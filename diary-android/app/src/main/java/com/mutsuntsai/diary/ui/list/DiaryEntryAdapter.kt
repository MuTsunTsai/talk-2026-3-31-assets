package com.mutsuntsai.diary.ui.list

import android.text.Html
import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.DiffUtil
import androidx.recyclerview.widget.ListAdapter
import androidx.recyclerview.widget.RecyclerView
import com.mutsuntsai.diary.data.DiaryEntry
import com.mutsuntsai.diary.databinding.ItemDiaryEntryBinding
import com.mutsuntsai.diary.util.DateFormatter

class DiaryEntryAdapter(
	private val onItemClick: (DiaryEntry) -> Unit
) : ListAdapter<DiaryEntry, DiaryEntryAdapter.ViewHolder>(DiffCallback) {

	override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): ViewHolder {
		val binding = ItemDiaryEntryBinding.inflate(
			LayoutInflater.from(parent.context), parent, false
		)
		return ViewHolder(binding)
	}

	override fun onBindViewHolder(holder: ViewHolder, position: Int) {
		holder.bind(getItem(position))
	}

	inner class ViewHolder(
		private val binding: ItemDiaryEntryBinding
	) : RecyclerView.ViewHolder(binding.root) {
		fun bind(entry: DiaryEntry) {
			binding.textDate.text = DateFormatter.formatDate(entry.updatedAt)
			binding.textTitle.text = entry.title.ifEmpty { "無標題" }
			// 將 HTML 轉為純文字作為預覽
			val plainText = Html.fromHtml(entry.content, Html.FROM_HTML_MODE_COMPACT).toString().trim()
			binding.textPreview.text = plainText
			binding.root.setOnClickListener { onItemClick(entry) }
		}
	}

	private object DiffCallback : DiffUtil.ItemCallback<DiaryEntry>() {
		override fun areItemsTheSame(oldItem: DiaryEntry, newItem: DiaryEntry): Boolean =
			oldItem.id == newItem.id

		override fun areContentsTheSame(oldItem: DiaryEntry, newItem: DiaryEntry): Boolean =
			oldItem == newItem
	}
}
