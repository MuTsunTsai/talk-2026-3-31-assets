package com.mutsuntsai.diary.ui.edit

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.mutsuntsai.diary.data.DiaryDatabase
import com.mutsuntsai.diary.data.DiaryEntry
import com.mutsuntsai.diary.data.DiaryRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

class DiaryEditViewModel(application: Application) : AndroidViewModel(application) {
	private val repository: DiaryRepository

	private val _entry = MutableStateFlow<DiaryEntry?>(null)
	val entry = _entry.asStateFlow()

	private val _deleted = MutableStateFlow(false)
	val deleted = _deleted.asStateFlow()

	var entryId: Long = -1L
		private set

	val isNewEntry: Boolean get() = entryId == -1L

	init {
		val dao = DiaryDatabase.getInstance(application).diaryDao()
		repository = DiaryRepository(dao)
	}

	fun loadEntry(id: Long) {
		entryId = id
		if (id != -1L) {
			viewModelScope.launch {
				_entry.value = repository.getEntryById(id)
			}
		}
	}

	fun saveEntry(title: String, content: String) {
		// 標題和內容都為空就不儲存
		if (title.isBlank() && content.isBlank()) return

		viewModelScope.launch {
			val now = System.currentTimeMillis()
			if (isNewEntry) {
				val newEntry = DiaryEntry(
					title = title,
					content = content,
					createdAt = now,
					updatedAt = now
				)
				entryId = repository.insert(newEntry)
				_entry.value = newEntry.copy(id = entryId)
			} else {
				val existing = _entry.value ?: return@launch
				val updated = existing.copy(
					title = title,
					content = content,
					updatedAt = now
				)
				repository.update(updated)
				_entry.value = updated
			}
		}
	}

	fun deleteEntry() {
		viewModelScope.launch {
			val current = _entry.value ?: return@launch
			repository.delete(current)
			_deleted.value = true
		}
	}
}
