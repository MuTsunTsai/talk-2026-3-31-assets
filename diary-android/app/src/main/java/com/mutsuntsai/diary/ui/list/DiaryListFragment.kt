package com.mutsuntsai.diary.ui.list

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.core.os.bundleOf
import androidx.core.view.isVisible
import androidx.fragment.app.Fragment
import androidx.fragment.app.viewModels
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.lifecycleScope
import androidx.lifecycle.repeatOnLifecycle
import androidx.navigation.fragment.findNavController
import androidx.recyclerview.widget.LinearLayoutManager
import com.mutsuntsai.diary.R
import com.mutsuntsai.diary.databinding.FragmentDiaryListBinding
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.launch

class DiaryListFragment : Fragment() {
	private var _binding: FragmentDiaryListBinding? = null
	private val binding get() = _binding!!

	private val viewModel: DiaryListViewModel by viewModels()

	override fun onCreateView(
		inflater: LayoutInflater, container: ViewGroup?, savedInstanceState: Bundle?
	): View {
		_binding = FragmentDiaryListBinding.inflate(inflater, container, false)
		return binding.root
	}

	override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
		super.onViewCreated(view, savedInstanceState)

		val adapter = DiaryEntryAdapter { entry ->
			findNavController().navigate(
				R.id.action_list_to_edit,
				bundleOf("entryId" to entry.id)
			)
		}

		binding.recyclerView.apply {
			layoutManager = LinearLayoutManager(requireContext())
			this.adapter = adapter
		}

		binding.fabAdd.setOnClickListener {
			findNavController().navigate(
				R.id.action_list_to_edit,
				bundleOf("entryId" to -1L)
			)
		}

		viewLifecycleOwner.lifecycleScope.launch {
			viewLifecycleOwner.repeatOnLifecycle(Lifecycle.State.STARTED) {
				viewModel.entries.collectLatest { entries ->
					adapter.submitList(entries)
					binding.emptyText.isVisible = entries.isEmpty()
					binding.recyclerView.isVisible = entries.isNotEmpty()
				}
			}
		}
	}

	override fun onDestroyView() {
		super.onDestroyView()
		_binding = null
	}
}
