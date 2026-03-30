package com.mutsuntsai.diary.ui.list

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.mutsuntsai.diary.data.DiaryDatabase
import com.mutsuntsai.diary.data.DiaryEntry
import com.mutsuntsai.diary.data.DiaryRepository
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

class DiaryListViewModel(application: Application) : AndroidViewModel(application) {
	private val repository: DiaryRepository

	val entries: StateFlow<List<DiaryEntry>>

	init {
		val dao = DiaryDatabase.getInstance(application).diaryDao()
		repository = DiaryRepository(dao)
		entries = repository.allEntries.stateIn(
			viewModelScope,
			SharingStarted.WhileSubscribed(5000),
			emptyList()
		)
	}

	fun deleteEntry(entry: DiaryEntry) {
		viewModelScope.launch {
			repository.delete(entry)
		}
	}
}
