package com.mutsuntsai.diary.util

import android.content.Context
import android.net.Uri
import androidx.core.content.FileProvider
import java.io.File
import java.io.FileOutputStream

object ImageStorageHelper {

	/**
	 * 建立暫存圖片 URI 供相機使用
	 */
	fun createTempImageUri(context: Context): Uri {
		val cacheDir = File(context.cacheDir, "camera")
		cacheDir.mkdirs()
		val file = File(cacheDir, "temp_${System.currentTimeMillis()}.jpg")
		return FileProvider.getUriForFile(
			context,
			"${context.packageName}.fileprovider",
			file
		)
	}

	/**
	 * 將圖片從來源 URI 複製到內部儲存空間，回傳絕對路徑
	 */
	fun saveImageToInternal(context: Context, sourceUri: Uri): String? {
		return try {
			val imagesDir = File(context.filesDir, "images")
			imagesDir.mkdirs()
			val destFile = File(imagesDir, "img_${System.currentTimeMillis()}.jpg")
			context.contentResolver.openInputStream(sourceUri)?.use { input ->
				FileOutputStream(destFile).use { output ->
					input.copyTo(output)
				}
			}
			destFile.absolutePath
		} catch (e: Exception) {
			e.printStackTrace()
			null
		}
	}

}
