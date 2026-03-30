package com.mutsuntsai.diary.ui.edit

import android.Manifest
import android.net.Uri
import android.os.Bundle
import android.text.Html
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.activity.result.contract.ActivityResultContracts
import androidx.fragment.app.Fragment
import androidx.fragment.app.viewModels
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.lifecycleScope
import androidx.lifecycle.repeatOnLifecycle
import androidx.navigation.fragment.findNavController
import com.google.android.material.dialog.MaterialAlertDialogBuilder
import com.mutsuntsai.diary.R
import com.mutsuntsai.diary.databinding.FragmentDiaryEditBinding
import com.mutsuntsai.diary.util.ImageStorageHelper
import com.mutsuntsai.diary.util.ShareHelper
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.launch

class DiaryEditFragment : Fragment() {
	private var _binding: FragmentDiaryEditBinding? = null
	private val binding get() = _binding!!

	private val viewModel: DiaryEditViewModel by viewModels()

	private var pendingCameraUri: Uri? = null
	private var isLoaded = false

	// 拍照
	private val takePictureLauncher = registerForActivityResult(
		ActivityResultContracts.TakePicture()
	) { success ->
		if (success) {
			pendingCameraUri?.let { uri ->
				val path = ImageStorageHelper.saveImageToInternal(requireContext(), uri)
				if (path != null) {
					insertImageToEditor("file://$path")
				}
			}
		}
	}

	// 從相簿選擇
	private val pickImageLauncher = registerForActivityResult(
		ActivityResultContracts.GetContent()
	) { uri: Uri? ->
		uri?.let {
			val path = ImageStorageHelper.saveImageToInternal(requireContext(), it)
			if (path != null) {
				insertImageToEditor("file://$path")
			}
		}
	}

	// 相機權限請求
	private val cameraPermissionLauncher = registerForActivityResult(
		ActivityResultContracts.RequestPermission()
	) { granted ->
		if (granted) {
			launchCamera()
		}
	}

	override fun onCreateView(
		inflater: LayoutInflater, container: ViewGroup?, savedInstanceState: Bundle?
	): View {
		_binding = FragmentDiaryEditBinding.inflate(inflater, container, false)
		return binding.root
	}

	override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
		super.onViewCreated(view, savedInstanceState)

		val entryId = arguments?.getLong("entryId", -1L) ?: -1L
		viewModel.loadEntry(entryId)

		setupToolbar()
		setupRichEditor()
		setupFormattingToolbar()
		observeViewModel()
	}

	private fun setupToolbar() {
		binding.toolbar.inflateMenu(R.menu.menu_edit)
		binding.toolbar.setNavigationOnClickListener {
			findNavController().navigateUp()
		}
		binding.toolbar.setOnMenuItemClickListener { item ->
			when (item.itemId) {
				R.id.action_share -> {
					shareEntry()
					true
				}
				R.id.action_delete -> {
					confirmDelete()
					true
				}
				else -> false
			}
		}

		// 新建時隱藏刪除按鈕
		if (viewModel.isNewEntry) {
			binding.toolbar.menu.findItem(R.id.action_delete)?.isVisible = false
		}
	}

	private fun setupRichEditor() {
		binding.richEditor.apply {
			settings.allowFileAccess = true
			setEditorHeight(200)
			setEditorFontSize(16)
			setPadding(16, 16, 16, 16)
			setPlaceholder(getString(R.string.content_hint))
			loadCSS("file:///android_asset/editor_style.css")
		}
	}

	private fun setupFormattingToolbar() {
		binding.btnBold.setOnClickListener { binding.richEditor.setBold() }
		binding.btnItalic.setOnClickListener { binding.richEditor.setItalic() }
		binding.btnHeading.setOnClickListener { binding.richEditor.setHeading(2) }
		binding.btnList.setOnClickListener { binding.richEditor.setBullets() }
		binding.btnImage.setOnClickListener { showImagePicker() }
	}

	private fun observeViewModel() {
		viewLifecycleOwner.lifecycleScope.launch {
			viewLifecycleOwner.repeatOnLifecycle(Lifecycle.State.STARTED) {
				launch {
					viewModel.entry.collectLatest { entry ->
						if (entry != null && !isLoaded) {
							binding.editTitle.setText(entry.title)
							binding.richEditor.html = entry.content
							isLoaded = true
							// 載入後顯示刪除按鈕
							binding.toolbar.menu.findItem(R.id.action_delete)?.isVisible = true
						}
					}
				}
				launch {
					viewModel.deleted.collectLatest { deleted ->
						if (deleted) {
							findNavController().navigateUp()
						}
					}
				}
			}
		}
	}

	private fun showImagePicker() {
		val sheet = ImagePickerBottomSheet { choice ->
			when (choice) {
				ImagePickerBottomSheet.Choice.CAMERA -> {
					cameraPermissionLauncher.launch(Manifest.permission.CAMERA)
				}
				ImagePickerBottomSheet.Choice.GALLERY -> {
					pickImageLauncher.launch("image/*")
				}
			}
		}
		sheet.show(childFragmentManager, "image_picker")
	}

	private fun insertImageToEditor(url: String) {
		// 確保編輯器有焦點；若無焦點，focusEditor 會將游標移到內容最後面
		binding.richEditor.focusEditor()
		binding.richEditor.insertImage(url, "photo")
	}

	private fun launchCamera() {
		val uri = ImageStorageHelper.createTempImageUri(requireContext())
		pendingCameraUri = uri
		takePictureLauncher.launch(uri)
	}

	private fun shareEntry() {
		val title = binding.editTitle.text.toString()
		val html = binding.richEditor.html ?: ""
		val plainText = Html.fromHtml(html, Html.FROM_HTML_MODE_COMPACT).toString().trim()
		ShareHelper.share(requireContext(), title, plainText)
	}

	private fun confirmDelete() {
		MaterialAlertDialogBuilder(requireContext())
			.setTitle(R.string.delete_confirm_title)
			.setMessage(R.string.delete_confirm_message)
			.setPositiveButton(R.string.delete) { _, _ -> viewModel.deleteEntry() }
			.setNegativeButton(R.string.cancel, null)
			.show()
	}

	override fun onPause() {
		super.onPause()
		// 自動儲存
		val title = binding.editTitle.text.toString()
		val content = binding.richEditor.html ?: ""
		viewModel.saveEntry(title, content)
	}

	override fun onDestroyView() {
		super.onDestroyView()
		_binding = null
	}
}
