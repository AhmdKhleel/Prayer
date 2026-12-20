package com.ahmadkhalel.prayertracker

import android.Manifest
import android.content.ContentValues
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.provider.MediaStore
import android.webkit.JavascriptInterface
import android.widget.Toast
import androidx.core.view.WindowCompat
import java.io.File

/** Functions the web app calls through window.AndroidBridge */
class AndroidBridge(private val a: MainActivity) {
    private val prefs = a.getSharedPreferences("pt", Context.MODE_PRIVATE)

    // Export: save JSON / CSV into the Downloads folder (Android 10+)
    @JavascriptInterface fun saveFile(name: String, text: String, mime: String) {
        val v = ContentValues().apply {
            put(MediaStore.Downloads.DISPLAY_NAME, name)
            put(MediaStore.Downloads.MIME_TYPE, mime)
        }
        val uri = a.contentResolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v)
        uri?.let { a.contentResolver.openOutputStream(it)?.use { o -> o.write(text.toByteArray()) } }
        a.runOnUiThread { Toast.makeText(a, "Downloads/$name", Toast.LENGTH_LONG).show() }
    }

    // Safety copy of the data in case WebView storage is ever cleared
    @JavascriptInterface fun saveBackup(json: String) { File(a.filesDir, "backup.json").writeText(json) }
    @JavascriptInterface fun loadBackup(): String =
        File(a.filesDir, "backup.json").let { if (it.exists()) it.readText() else "" }

    @JavascriptInterface fun share(text: String) {
        val i = Intent(Intent.ACTION_SEND).apply { type = "text/plain"; putExtra(Intent.EXTRA_TEXT, text) }
        a.runOnUiThread { a.startActivity(Intent.createChooser(i, null)) }
    }

    @JavascriptInterface fun openUrl(url: String) {
        a.runOnUiThread { a.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url))) }
    }

    // Match the system bars with the app theme ("light" or "dark")
    @JavascriptInterface fun setTheme(theme: String) {
        a.runOnUiThread {
            val light = theme == "light"
            a.window.decorView.setBackgroundColor(Color.parseColor(if (light) "#FAF9F5" else "#0A0A0A"))
            WindowCompat.getInsetsController(a.window, a.web).apply {
                isAppearanceLightStatusBars = light
                isAppearanceLightNavigationBars = light
            }
        }
    }

    // Reminder is skipped when all five prayers are already logged today
    @JavascriptInterface fun setDay(date: String, allLogged: Boolean) {
        prefs.edit().putString("doneDate", if (allLogged) date else "").apply()
    }

    @JavascriptInterface fun setReminder(on: Boolean, title: String, body: String, hour: Int, minute: Int) {
        prefs.edit().putBoolean("rem", on).putString("title", title).putString("body", body)
            .putInt("h", hour).putInt("m", minute).apply()
        if (on) a.runOnUiThread { a.askNotif() }
        Reminder.schedule(a)
    }

    @JavascriptInterface fun testNotify() {
        a.runOnUiThread { a.askNotif() }
        Reminder.notifyNow(a, true)
    }

    @JavascriptInterface fun openNotifSettings() {
        val i = Intent(android.provider.Settings.ACTION_APP_NOTIFICATION_SETTINGS)
            .putExtra(android.provider.Settings.EXTRA_APP_PACKAGE, a.packageName)
        a.runOnUiThread { a.startActivity(i) }
    }
}
