package com.mutsuntsai.diary.ui.edit

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.LinearLayout
import android.widget.TextView
import com.google.android.material.bottomsheet.BottomSheetDialogFragment
import com.mutsuntsai.diary.R

class ImagePickerBottomSheet(
	private val onChoice: (Choice) -> Unit
) : BottomSheetDialogFragment() {

	enum class Choice { CAMERA, GALLERY }

	override fun onCreateView(
		inflater: LayoutInflater, container: ViewGroup?, savedInstanceState: Bundle?
	): View {
		val layout = LinearLayout(requireContext()).apply {
			orientation = LinearLayout.VERTICAL
			setPadding(0, 32, 0, 32)
		}

		val cameraOption = TextView(requireContext()).apply {
			text = getString(R.string.take_photo)
			textSize = 16f
			setPadding(64, 32, 64, 32)
			setOnClickListener {
				dismiss()
				onChoice(Choice.CAMERA)
			}
		}

		val galleryOption = TextView(requireContext()).apply {
			text = getString(R.string.choose_from_gallery)
			textSize = 16f
			setPadding(64, 32, 64, 32)
			setOnClickListener {
				dismiss()
				onChoice(Choice.GALLERY)
			}
		}

		layout.addView(cameraOption)
		layout.addView(galleryOption)
		return layout
	}
}
