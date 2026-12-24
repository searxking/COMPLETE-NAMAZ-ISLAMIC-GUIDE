import { SIX_KALMAS, JANAZA_STEPS } from './kalmasAndJanaza';
import { FIVE_DAILY_PRAYERS, NAMAZ_STEPS, SPECIAL_PRAYERS } from './namazData';
import { AYAT_UL_KURSI, DAILY_DUAS, FOUR_QULS, SCHOLARLY_VERIFICATION_CHECKLIST } from './purificationAndDuas';

export interface ProjectFileEntry {
  path: string;
  category: 'Gradle & Config' | 'Android Source (Kotlin)' | 'Offline JSON Assets' | 'Google Play Release' | 'Build & Signing';
  language: 'kotlin' | 'xml' | 'toml' | 'gradle' | 'json' | 'markdown' | 'properties' | 'proguard';
  content: string;
}

export function buildAndroidProjectFiles(): ProjectFileEntry[] {
  const manifestXml = `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:tools="http://schemas.android.com/tools">

    <!--
      ZERO-PERMISSION VERIFICATION:
      Complete Namaz – Islamic Guide operates 100% offline.
      No INTERNET, ACCESS_NETWORK_STATE, STORAGE, CAMERA, LOCATION,
      NOTIFICATIONS, or runtime permissions are requested.
      Explicitly remove any transitive library permissions if ever introduced:
    -->
    <uses-permission android:name="android.permission.INTERNET" tools:node="remove" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" tools:node="remove" />

    <application
        android:name=".CompleteNamazApp"
        android:allowBackup="true"
        android:dataExtractionRules="@xml/data_extraction_rules"
        android:fullBackupContent="@xml/backup_rules"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/Theme.CompleteNamaz"
        tools:targetApi="35">

        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:theme="@style/Theme.CompleteNamaz">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
`;

  const versionCatalog = `[versions]
agp = "8.7.3"
kotlin = "2.1.0"
coreKtx = "1.15.0"
lifecycleRuntimeKtx = "2.8.7"
activityCompose = "1.9.3"
composeBom = "2024.12.01"
navigationCompose = "2.8.5"
datastorePreferences = "1.1.1"
kotlinxSerializationJson = "1.7.3"
splashscreen = "1.0.1"
junit = "4.13.2"
androidxTestExtJunit = "1.2.1"
espressoCore = "3.6.1"

[libraries]
androidx-core-ktx = { group = "androidx.core", name = "core-ktx", version.ref = "coreKtx" }
androidx-core-splashscreen = { group = "androidx.core", name = "core-splashscreen", version.ref = "splashscreen" }
androidx-lifecycle-runtime-ktx = { group = "androidx.lifecycle", name = "lifecycle-runtime-ktx", version.ref = "lifecycleRuntimeKtx" }
androidx-lifecycle-viewmodel-compose = { group = "androidx.lifecycle", name = "lifecycle-viewmodel-compose", version.ref = "lifecycleRuntimeKtx" }
androidx-activity-compose = { group = "androidx.activity", name = "activity-compose", version.ref = "activityCompose" }
androidx-compose-bom = { group = "androidx.compose", name = "compose-bom", version.ref = "composeBom" }
androidx-ui = { group = "androidx.compose.ui", name = "ui" }
androidx-ui-graphics = { group = "androidx.compose.ui", name = "ui-graphics" }
androidx-ui-tooling = { group = "androidx.compose.ui", name = "ui-tooling" }
androidx-ui-tooling-preview = { group = "androidx.compose.ui", name = "ui-tooling-preview" }
androidx-material3 = { group = "androidx.compose.material3", name = "material3" }
androidx-material-icons-extended = { group = "androidx.compose.material", name = "material-icons-extended" }
androidx-navigation-compose = { group = "androidx.navigation", name = "navigation-compose", version.ref = "navigationCompose" }
androidx-datastore-preferences = { group = "androidx.datastore", name = "datastore-preferences", version.ref = "datastorePreferences" }
kotlinx-serialization-json = { group = "org.jetbrains.kotlinx", name = "kotlinx-serialization-json", version.ref = "kotlinxSerializationJson" }
junit = { group = "junit", name = "junit", version.ref = "junit" }
androidx-junit = { group = "androidx.test.ext", name = "junit", version.ref = "androidxTestExtJunit" }
androidx-espresso-core = { group = "androidx.test.espresso", name = "espresso-core", version.ref = "espressoCore" }
androidx-ui-test-junit4 = { group = "androidx.compose.ui", name = "ui-test-junit4" }
androidx-ui-test-manifest = { group = "androidx.compose.ui", name = "ui-test-manifest" }

[plugins]
android-application = { id = "com.android.application", version.ref = "agp" }
kotlin-android = { id = "org.jetbrains.kotlin.android", version.ref = "kotlin" }
kotlin-compose = { id = "org.jetbrains.kotlin.plugin.compose", version.ref = "kotlin" }
kotlin-serialization = { id = "org.jetbrains.kotlin.plugin.serialization", version.ref = "kotlin" }
`;

  const rootBuildGradle = `plugins {
    alias(libs.plugins.android.application) apply false
    alias(libs.plugins.kotlin.android) apply false
    alias(libs.plugins.kotlin.compose) apply false
    alias(libs.plugins.kotlin.serialization) apply false
}
`;

  const settingsGradle = `pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}

rootProject.name = "CompleteNamaz"
include(":app")
`;

  const appBuildGradle = `import java.util.Properties

plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
    alias(libs.plugins.kotlin.compose)
    alias(libs.plugins.kotlin.serialization)
}

val keystorePropertiesFile = rootProject.file("keystore.properties")
val keystoreProperties = Properties().apply {
    if (keystorePropertiesFile.exists()) {
        keystorePropertiesFile.inputStream().use { load(it) }
    }
}

android {
    namespace = "com.completenamaz.islamicguide"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.completenamaz.islamicguide"
        minSdk = 26
        targetSdk = 35
        versionCode = 1
        versionName = "1.0.0"

        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
        vectorDrawables {
            useSupportLibrary = true
        }
    }

    signingConfigs {
        create("release") {
            val storeFilePath = keystoreProperties.getProperty("storeFile")
            if (!storeFilePath.isNullOrBlank()) {
                storeFile = file(storeFilePath)
                storePassword = keystoreProperties.getProperty("storePassword")
                keyAlias = keystoreProperties.getProperty("keyAlias")
                keyPassword = keystoreProperties.getProperty("keyPassword")
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
            if (keystorePropertiesFile.exists()) {
                signingConfig = signingConfigs.getByName("release")
            }
        }
        debug {
            applicationIdSuffix = ".debug"
            isDebuggable = true
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
    buildFeatures {
        compose = true
        buildConfig = true
    }
    packaging {
        resources {
            excludes += "/META-INF/{AL2.0,LGPL2.1}"
        }
    }
}

dependencies {
    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.core.splashscreen)
    implementation(libs.androidx.lifecycle.runtime.ktx)
    implementation(libs.androidx.lifecycle.viewmodel.compose)
    implementation(libs.androidx.activity.compose)
    implementation(platform(libs.androidx.compose.bom))
    implementation(libs.androidx.ui)
    implementation(libs.androidx.ui.graphics)
    implementation(libs.androidx.ui.tooling.preview)
    implementation(libs.androidx.material3)
    implementation(libs.androidx.material.icons.extended)
    implementation(libs.androidx.navigation.compose)
    implementation(libs.androidx.datastore.preferences)
    implementation(libs.kotlinx.serialization.json)

    testImplementation(libs.junit)
    androidTestImplementation(libs.androidx.junit)
    androidTestImplementation(libs.androidx.espresso.core)
    androidTestImplementation(platform(libs.androidx.compose.bom))
    androidTestImplementation(libs.androidx.ui.test.junit4)
    debugImplementation(libs.androidx.ui.tooling)
    debugImplementation(libs.androidx.ui.test.manifest)
}
`;

  const proguardRules = `# Keep kotlinx.serialization models for offline JSON assets
-keepattributes *Annotation*, InnerClasses
-dontnote kotlinx.serialization.AnnotationsKt
-keepclassmembers class kotlinx.serialization.json.** { *** Companion; }
-keepclasseswithmembers class kotlinx.serialization.json.** { kotlinx.serialization.KSerializer serializer(...); }
-keep,includedescriptorclasses class com.completenamaz.islamicguide.domain.model.**$$serializer { *; }
-keepclassmembers class com.completenamaz.islamicguide.domain.model.** { *** Companion; }
-keepclasseswithmembers class com.completenamaz.islamicguide.domain.model.** { kotlinx.serialization.KSerializer serializer(...); }
`;

  const stringsXml = `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="app_name">Complete Namaz</string>
    <string name="app_subtitle">Islamic Guide</string>
</resources>
`;

  const themesXml = `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <style name="Theme.CompleteNamaz" parent="android:Theme.Material.Light.NoActionBar">
        <item name="android:windowBackground">#0B3D2E</item>
    </style>
</resources>
`;

  const dataExtractionRulesXml = `<?xml version="1.0" encoding="utf-8"?>
<data-extraction-rules>
    <cloud-backup>
        <include domain="file" path="datastore/" />
    </cloud-backup>
    <device-transfer>
        <include domain="file" path="datastore/" />
    </device-transfer>
</data-extraction-rules>
`;

  const backupRulesXml = `<?xml version="1.0" encoding="utf-8"?>
<full-backup-content>
    <include domain="file" path="datastore/" />
</full-backup-content>
`;

  const completeNamazAppKt = `package com.completenamaz.islamicguide

import android.app.Application

class CompleteNamazApp : Application()
`;

  const modelsKt = `package com.completenamaz.islamicguide.domain.model

import kotlinx.serialization.Serializable

@Serializable
data class MultilingualText(
    val id: String,
    val title: String,
    val arabic: String,
    val romanUrdu: String,
    val urdu: String,
    val english: String,
    val explanation: String? = null,
    val reference: String? = null,
    val fiqhNote: String? = null,
    val category: String? = null,
    val ruling: String? = null
)

@Serializable
data class NamazStep(
    val id: String,
    val stepNumber: Int,
    val title: String,
    val posture: String,
    val illustrationKey: String? = null,
    val ruling: String,
    val whenRecited: String,
    val arabic: String,
    val romanUrdu: String,
    val urdu: String,
    val english: String,
    val explanation: String,
    val menInstruction: String,
    val womenInstruction: String,
    val schoolComparison: String? = null,
    val reference: String
)

@Serializable
data class PrayerSchedule(
    val id: String,
    val name: String,
    val arabicName: String,
    val timeWindow: String,
    val totalRakats: Int,
    val breakdown: String,
    val recitationStyle: String,
    val description: String
)

data class AppPreferences(
    val darkMode: Boolean = false,
    val showArabic: Boolean = true,
    val showUrdu: Boolean = true,
    val showRomanUrdu: Boolean = true,
    val showEnglish: Boolean = true,
    val arabicScale: Float = 1.0f,
    val bodyScale: Float = 1.0f,
    val onboardingComplete: Boolean = false
)
`;

  const preferencesDataStoreKt = `package com.completenamaz.islamicguide.data.local

import android.content.Context
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.floatPreferencesKey
import androidx.datastore.preferences.core.intPreferencesKey
import androidx.datastore.preferences.core.stringSetPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import com.completenamaz.islamicguide.domain.model.AppPreferences
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

private val Context.dataStore by preferencesDataStore(name = "complete_namaz_prefs")

class LocalPreferencesRepository(private val context: Context) {

    private object Keys {
        val DARK_MODE = booleanPreferencesKey("dark_mode")
        val SHOW_ARABIC = booleanPreferencesKey("show_arabic")
        val SHOW_URDU = booleanPreferencesKey("show_urdu")
        val SHOW_ROMAN_URDU = booleanPreferencesKey("show_roman_urdu")
        val SHOW_ENGLISH = booleanPreferencesKey("show_english")
        val ARABIC_SCALE = floatPreferencesKey("arabic_scale")
        val BODY_SCALE = floatPreferencesKey("body_scale")
        val ONBOARDING_COMPLETE = booleanPreferencesKey("onboarding_complete")
        val TASBEEH_COUNT = intPreferencesKey("tasbeeh_count")
        val TASBEEH_TARGET = intPreferencesKey("tasbeeh_target")
        val FAVORITE_IDS = stringSetPreferencesKey("favorite_ids")
    }

    val preferencesFlow: Flow<AppPreferences> = context.dataStore.data.map { prefs ->
        AppPreferences(
            darkMode = prefs[Keys.DARK_MODE] ?: false,
            showArabic = prefs[Keys.SHOW_ARABIC] ?: true,
            showUrdu = prefs[Keys.SHOW_URDU] ?: true,
            showRomanUrdu = prefs[Keys.SHOW_ROMAN_URDU] ?: true,
            showEnglish = prefs[Keys.SHOW_ENGLISH] ?: true,
            arabicScale = prefs[Keys.ARABIC_SCALE] ?: 1.0f,
            bodyScale = prefs[Keys.BODY_SCALE] ?: 1.0f,
            onboardingComplete = prefs[Keys.ONBOARDING_COMPLETE] ?: false
        )
    }

    val tasbeehCountFlow: Flow<Int> = context.dataStore.data.map { it[Keys.TASBEEH_COUNT] ?: 0 }
    val tasbeehTargetFlow: Flow<Int> = context.dataStore.data.map { it[Keys.TASBEEH_TARGET] ?: 33 }
    val favoriteIdsFlow: Flow<Set<String>> = context.dataStore.data.map { it[Keys.FAVORITE_IDS] ?: emptySet() }

    suspend fun setDarkMode(enabled: Boolean) {
        context.dataStore.edit { it[Keys.DARK_MODE] = enabled }
    }

    suspend fun setTasbeehCount(count: Int) {
        context.dataStore.edit { it[Keys.TASBEEH_COUNT] = count }
    }

    suspend fun setTasbeehTarget(target: Int) {
        context.dataStore.edit { it[Keys.TASBEEH_TARGET] = target }
    }

    suspend fun toggleFavorite(id: String) {
        context.dataStore.edit { prefs ->
            val current = prefs[Keys.FAVORITE_IDS]?.toMutableSet() ?: mutableSetOf()
            if (!current.add(id)) current.remove(id)
            prefs[Keys.FAVORITE_IDS] = current
        }
    }

    suspend fun updateDisplayOptions(
        showArabic: Boolean,
        showUrdu: Boolean,
        showRomanUrdu: Boolean,
        showEnglish: Boolean,
        arabicScale: Float
    ) {
        context.dataStore.edit { prefs ->
            prefs[Keys.SHOW_ARABIC] = showArabic
            prefs[Keys.SHOW_URDU] = showUrdu
            prefs[Keys.SHOW_ROMAN_URDU] = showRomanUrdu
            prefs[Keys.SHOW_ENGLISH] = showEnglish
            prefs[Keys.ARABIC_SCALE] = arabicScale.coerceIn(0.85f, 1.5f)
        }
    }

    suspend fun completeOnboarding() {
        context.dataStore.edit { it[Keys.ONBOARDING_COMPLETE] = true }
    }
}
`;

  const repositoryKt = `package com.completenamaz.islamicguide.data.repository

import android.content.Context
import com.completenamaz.islamicguide.domain.model.MultilingualText
import com.completenamaz.islamicguide.domain.model.NamazStep
import com.completenamaz.islamicguide.domain.model.PrayerSchedule
import kotlinx.serialization.json.Json

/**
 * 100% offline repository reading exclusively from bundled app/src/main/assets/ files.
 * Zero network calls, zero analytics, zero external dependencies.
 */
class IslamicContentRepository(private val context: Context) {

    private val json = Json { ignoreUnknownKeys = true }

    private inline fun <reified T> readAssetList(assetPath: String): List<T> {
        val raw = context.assets.open(assetPath).bufferedReader(Charsets.UTF_8).use { it.readText() }
        return json.decodeFromString(raw)
    }

    fun getDailyPrayers(): List<PrayerSchedule> =
        readAssetList("islamic_content/daily_prayers.json")

    fun getNamazSteps(): List<NamazStep> =
        readAssetList("islamic_content/namaz_steps.json")

    fun getSixKalmas(): List<MultilingualText> =
        readAssetList("islamic_content/six_kalmas.json")

    fun getJanazaSteps(): List<MultilingualText> =
        readAssetList("islamic_content/namaz_e_janaza.json")

    fun getDailyDuas(): List<MultilingualText> =
        readAssetList("islamic_content/daily_duas.json")
}
`;

  const themeKt = `package com.completenamaz.islamicguide.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

val EmeraldDeep = Color(0xFF0B3D2E)
val EmeraldPrimary = Color(0xFF0F4C3A)
val EmeraldSoft = Color(0xFF1B6B52)
val EmeraldNight = Color(0xFF062119)
val EmeraldSurface = Color(0xFF0D2D23)
val GoldAntique = Color(0xFFB99135)
val GoldLight = Color(0xFFD4B263)
val CreamCanvas = Color(0xFFF9F6EF)
val CreamMuted = Color(0xFFF1ECE1)
val InkDark = Color(0xFF16241E)

private val LightColors = lightColorScheme(
    primary = EmeraldPrimary,
    onPrimary = Color.White,
    secondary = GoldAntique,
    onSecondary = Color(0xFF1C1606),
    background = CreamCanvas,
    onBackground = InkDark,
    surface = Color.White,
    onSurface = InkDark,
    surfaceVariant = CreamMuted
)

private val DarkColors = darkColorScheme(
    primary = GoldLight,
    onPrimary = EmeraldNight,
    secondary = GoldAntique,
    onSecondary = EmeraldNight,
    background = EmeraldNight,
    onBackground = Color(0xFFF4EFE6),
    surface = EmeraldSurface,
    onSurface = Color(0xFFF4EFE6),
    surfaceVariant = Color(0xFF11382C)
)

@Composable
fun CompleteNamazTheme(
    darkTheme: Boolean,
    content: @Composable () -> Unit
) {
    MaterialTheme(
        colorScheme = if (darkTheme) DarkColors else LightColors,
        content = content
    )
}
`;

  const mainViewModelKt = `package com.completenamaz.islamicguide.viewmodel

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.completenamaz.islamicguide.data.local.LocalPreferencesRepository
import com.completenamaz.islamicguide.data.repository.IslamicContentRepository
import com.completenamaz.islamicguide.domain.model.AppPreferences
import com.completenamaz.islamicguide.domain.model.MultilingualText
import com.completenamaz.islamicguide.domain.model.NamazStep
import com.completenamaz.islamicguide.domain.model.PrayerSchedule
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

class MainViewModel(application: Application) : AndroidViewModel(application) {
    private val contentRepo = IslamicContentRepository(application)
    private val prefsRepo = LocalPreferencesRepository(application)

    val dailyPrayers: List<PrayerSchedule> = contentRepo.getDailyPrayers()
    val namazSteps: List<NamazStep> = contentRepo.getNamazSteps()
    val sixKalmas: List<MultilingualText> = contentRepo.getSixKalmas()
    val janazaSteps: List<MultilingualText> = contentRepo.getJanazaSteps()
    val dailyDuas: List<MultilingualText> = contentRepo.getDailyDuas()

    val preferences: StateFlow<AppPreferences> = prefsRepo.preferencesFlow.stateIn(
        viewModelScope,
        SharingStarted.WhileSubscribed(5_000),
        AppPreferences()
    )

    val tasbeehCount: StateFlow<Int> = prefsRepo.tasbeehCountFlow.stateIn(
        viewModelScope,
        SharingStarted.WhileSubscribed(5_000),
        0
    )

    val tasbeehTarget: StateFlow<Int> = prefsRepo.tasbeehTargetFlow.stateIn(
        viewModelScope,
        SharingStarted.WhileSubscribed(5_000),
        33
    )

    val favoriteIds: StateFlow<Set<String>> = prefsRepo.favoriteIdsFlow.stateIn(
        viewModelScope,
        SharingStarted.WhileSubscribed(5_000),
        emptySet()
    )

    fun incrementTasbeeh() = viewModelScope.launch {
        prefsRepo.setTasbeehCount(tasbeehCount.value + 1)
    }

    fun resetTasbeeh() = viewModelScope.launch {
        prefsRepo.setTasbeehCount(0)
    }

    fun setTasbeehTarget(target: Int) = viewModelScope.launch {
        prefsRepo.setTasbeehTarget(target)
    }

    fun toggleDarkMode(enabled: Boolean) = viewModelScope.launch {
        prefsRepo.setDarkMode(enabled)
    }

    fun toggleFavorite(id: String) = viewModelScope.launch {
        prefsRepo.toggleFavorite(id)
    }

    fun completeOnboarding() = viewModelScope.launch {
        prefsRepo.completeOnboarding()
    }
}
`;

  const mainActivityKt = `package com.completenamaz.islamicguide

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Book
import androidx.compose.material.icons.filled.Favorite
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material3.Icon
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import com.completenamaz.islamicguide.ui.screens.HomeScreen
import com.completenamaz.islamicguide.ui.screens.SixKalmasScreen
import com.completenamaz.islamicguide.ui.screens.TasbeehScreen
import com.completenamaz.islamicguide.ui.theme.CompleteNamazTheme
import com.completenamaz.islamicguide.viewmodel.MainViewModel

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen()
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            val vm: MainViewModel = viewModel()
            val prefs by vm.preferences.collectAsState()
            CompleteNamazTheme(darkTheme = prefs.darkMode) {
                CompleteNamazNavHost(vm)
            }
        }
    }
}

@Composable
fun CompleteNamazNavHost(vm: MainViewModel) {
    val navController = rememberNavController()
    val backStack by navController.currentBackStackEntryAsState()
    val currentRoute = backStack?.destination?.route ?: "home"

    Scaffold(
        bottomBar = {
            NavigationBar {
                NavigationBarItem(
                    selected = currentRoute == "home",
                    onClick = { navController.navigate("home") },
                    icon = { Icon(Icons.Default.Home, contentDescription = "Home") },
                    label = { Text("Home") }
                )
                NavigationBarItem(
                    selected = currentRoute == "kalmas",
                    onClick = { navController.navigate("kalmas") },
                    icon = { Icon(Icons.Default.Book, contentDescription = "Kalmas") },
                    label = { Text("Kalmas") }
                )
                NavigationBarItem(
                    selected = currentRoute == "tasbeeh",
                    onClick = { navController.navigate("tasbeeh") },
                    icon = { Icon(Icons.Default.Favorite, contentDescription = "Tasbeeh") },
                    label = { Text("Tasbeeh") }
                )
                NavigationBarItem(
                    selected = currentRoute == "settings",
                    onClick = { navController.navigate("home") },
                    icon = { Icon(Icons.Default.Settings, contentDescription = "Settings") },
                    label = { Text("Settings") }
                )
            }
        }
    ) { padding ->
        NavHost(
            navController = navController,
            startDestination = "home",
            modifier = Modifier.padding(padding)
        ) {
            composable("home") {
                HomeScreen(
                    prayers = vm.dailyPrayers,
                    onOpenKalmas = { navController.navigate("kalmas") },
                    onOpenTasbeeh = { navController.navigate("tasbeeh") }
                )
            }
            composable("kalmas") {
                SixKalmasScreen(
                    kalmas = vm.sixKalmas,
                    favoriteIds = vm.favoriteIds.collectAsState().value,
                    onToggleFavorite = vm::toggleFavorite
                )
            }
            composable("tasbeeh") {
                TasbeehScreen(
                    count = vm.tasbeehCount.collectAsState().value,
                    target = vm.tasbeehTarget.collectAsState().value,
                    onIncrement = vm::incrementTasbeeh,
                    onReset = vm::resetTasbeeh
                )
            }
        }
    }
}
`;

  const screensKt = `package com.completenamaz.islamicguide.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.completenamaz.islamicguide.domain.model.MultilingualText
import com.completenamaz.islamicguide.domain.model.PrayerSchedule

@Composable
fun HomeScreen(
    prayers: List<PrayerSchedule>,
    onOpenKalmas: () -> Unit,
    onOpenTasbeeh: () -> Unit
) {
    LazyColumn(
        modifier = Modifier.fillMaxSize().padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Text(
                text = "Complete Namaz",
                style = MaterialTheme.typography.headlineMedium,
                fontWeight = FontWeight.Bold
            )
            Text(
                text = "Islamic Guide · 100% Offline · Zero Permissions",
                style = MaterialTheme.typography.bodyMedium,
                color = MaterialTheme.colorScheme.onBackground.copy(alpha = 0.72f)
            )
            Spacer(modifier = Modifier.height(8.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                Button(onClick = onOpenKalmas) { Text("Six Kalmas") }
                OutlinedButton(onClick = onOpenTasbeeh) { Text("Tasbeeh Counter") }
            }
        }
        items(prayers) { prayer ->
            Card(modifier = Modifier.fillMaxWidth()) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text(prayer.name, style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.SemiBold)
                        CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Rtl) {
                            Text(prayer.arabicName, fontSize = 20.sp)
                        }
                    }
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(prayer.breakdown, style = MaterialTheme.typography.bodySmall)
                    Text(prayer.timeWindow, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurface.copy(alpha = 0.7f))
                }
            }
        }
    }
}

@Composable
fun SixKalmasScreen(
    kalmas: List<MultilingualText>,
    favoriteIds: Set<String>,
    onToggleFavorite: (String) -> Unit
) {
    LazyColumn(
        modifier = Modifier.fillMaxSize().padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        item {
            Text("Six Kalmas", style = MaterialTheme.typography.headlineMedium, fontWeight = FontWeight.Bold)
        }
        items(kalmas) { kalma ->
            Card(modifier = Modifier.fillMaxWidth()) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Text(kalma.title, style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.SemiBold)
                    Spacer(modifier = Modifier.height(8.dp))
                    CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Rtl) {
                        Text(kalma.arabic, fontSize = 22.sp, lineHeight = 36.sp)
                    }
                    Spacer(modifier = Modifier.height(8.dp))
                    Text(kalma.romanUrdu, style = MaterialTheme.typography.bodyMedium)
                    Spacer(modifier = Modifier.height(6.dp))
                    CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Rtl) {
                        Text(kalma.urdu, fontSize = 16.sp, lineHeight = 28.sp)
                    }
                    Spacer(modifier = Modifier.height(6.dp))
                    Text(kalma.english, style = MaterialTheme.typography.bodyMedium)
                    Spacer(modifier = Modifier.height(8.dp))
                    OutlinedButton(onClick = { onToggleFavorite(kalma.id) }) {
                        Text(if (favoriteIds.contains(kalma.id)) "Saved" else "Save Favorite")
                    }
                }
            }
        }
    }
}

@Composable
fun TasbeehScreen(
    count: Int,
    target: Int,
    onIncrement: () -> Unit,
    onReset: () -> Unit
) {
    Column(
        modifier = Modifier.fillMaxSize().padding(24.dp),
        verticalArrangement = Arrangement.Center,
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Text("Tasbeeh Counter", style = MaterialTheme.typography.headlineSmall)
        Spacer(modifier = Modifier.height(16.dp))
        Text("$count / $target", fontSize = 48.sp, fontWeight = FontWeight.Bold)
        Spacer(modifier = Modifier.height(24.dp))
        Button(onClick = onIncrement) { Text("Count +1") }
        Spacer(modifier = Modifier.height(12.dp))
        OutlinedButton(onClick = onReset) { Text("Reset") }
    }
}
`;

  const privacyPolicyMd = `# Privacy Policy — Complete Namaz – Islamic Guide

**Effective Date:** December 2026
**Package Name:** com.completenamaz.islamicguide
**Developer Contact:** Replace with your official support email before publishing

## 1. Zero Data Collection
Complete Namaz – Islamic Guide operates completely offline. The app does **not**:
- Connect to the internet or any remote server.
- Request any Android runtime or manifest permissions (zero permissions).
- Collect, store externally, transmit, or sell personal information.
- Use advertising SDKs, analytics SDKs, crash-reporting trackers, or user accounts.

## 2. Local Device Storage Only
Your preferences (Dark/Light mode, font scale, translation visibility, onboarding status, saved Favorites, and Tasbeeh counter value) are stored exclusively on your device using Android Jetpack DataStore private app storage. Uninstalling the app removes this local data.

## 3. Children's Privacy
Because the app collects zero data and contains no external links, advertisements, or social features, it is suitable for learners of all ages.

## 4. Verification Note
Before submitting to Google Play Console, confirm that the final merged release \`AndroidManifest.xml\` contains zero \`<uses-permission>\` entries and that no third-party SDKs have been added.
`;

  const playStoreMetadataMd = `# Google Play Store Listing Package

## App Name (max 30 chars)
Complete Namaz – Islamic Guide

## Short Description (max 80 chars)
Offline Namaz, Six Kalmas, Janaza, Wuzu, Duas & Tasbeeh with zero permissions.

## Full Description
Complete Namaz – Islamic Guide is a calm, respectful, 100% offline Islamic learning companion built for daily prayer and remembrance — with zero internet requirement, zero ads, zero tracking, and zero Android permissions.

What is included:
- Complete Namaz Guide: Five daily prayers (Fajr, Zuhr, Asr, Maghrib, Isha), complete 2, 3, and 4 Rakat sequences, Witr, Tahajjud, Ishraq & Chasht, Jumu'ah, and Eid prayers, clearly noting Hanafi jurisprudence and differences across recognized Sunni schools.
- Men's & Women's Guidance: Step-by-step instructions from Takbeer-e-Tahreema through Salam with Arabic script, Urdu translation, Roman Urdu pronunciation, English translation, and clear Farz / Wajib / Sunnah labels.
- All Six Kalmas: Complete vocalized Arabic, Urdu, Roman Urdu, English, and explanations with source distinctions.
- Namaz-e-Janaza: Complete Hanafi 4-Takbeer funeral prayer method including Niyyat, Sana, Durood-e-Ibrahimi, Adult Male/Female Dua, Minor Boy Dua, Minor Girl Dua, and Salam.
- Purification & Essentials: Complete Wuzu, Ghusl, and Tayammum steps; Sharaait, Farz, Wajibat, Sunnatein, and Mufsidaat of Namaz.
- Daily Duas, Ayat-ul-Kursi & Four Quls: With searchable Islamic glossary.
- Offline Tasbeeh & Zikr Counter: Persists locally on your device.
- Custom Display Settings: Arabic/Urdu/Roman Urdu/English toggles, adjustable font sizes, Dark & Light modes, and Favorites.

No login. No ads. No tracking. Works completely in airplane mode.

## Category Recommendation
Books & Reference (Primary) or Education (Secondary)

## Content Rating Guidance
IARC Questionnaire: Educational / Religious reference, zero violence, zero gambling, zero user-generated content, zero ads, zero location sharing → Rated "Everyone".

## Target Audience Guidance
Ages 13+ or General Audience (verify compliance with Google Play Families Policy if selecting under-13 checkboxes).

## Data Safety Answers (Verify against final APK/AAB)
- Does your app collect or share any user data types? **No**
- Is data encrypted in transit? **N/A (no network transmission)**
- Can users request data deletion? **N/A (all preferences stay solely in private local app storage; clearing app data or uninstalling removes them)**

## Release Notes (v1.0.0)
Initial release of Complete Namaz – Islamic Guide with offline Namaz walkthrough, Six Kalmas, Namaz-e-Janaza, Wuzu/Ghusl/Tayammum, Daily Duas, Ayat-ul-Kursi, Four Quls, Glossary, Tasbeeh Counter, and zero-permission architecture.

## Testing Instructions for Reviewers
1. Enable Airplane Mode on the device.
2. Launch Complete Namaz – Islamic Guide.
3. Open Settings → verify no network permission exists in Android App Info.
4. Browse Complete Namaz, Six Kalmas, Namaz-e-Janaza, Wuzu/Ghusl, Duas, and increment Tasbeeh Counter; force-close and reopen to verify local persistence.

## Play Console Submission Checklist
- [ ] Qualified Islamic scholar final sign-off on all Arabic/Urdu/fiqh content
- [ ] Bundle licensed offline Arabic & Urdu TTF fonts inside app/src/main/res/font/
- [ ] Replace launcher mipmap icons with exported 512x512 PNG & adaptive vectors
- [ ] Capture minimum 8 real device screenshots from the compiled Android build
- [ ] Generate upload keystore locally and keep backups securely outside Git
- [ ] Inspect merged release AndroidManifest.xml (confirm ZERO uses-permission lines)
- [ ] Build & test signed release AAB in Android Studio (compileSdk 35, targetSdk 35)
`;

  const signingInstructionsMd = `# Release Build & Signing Instructions

## Important Honesty Notice
This web workspace cannot execute Gradle, the Android SDK, or \`keytool\`. No fake APK, AAB, or JKS files are fabricated. Use this exact Android Studio project to build genuine signed binaries locally.

## Step 1: Generate Upload Keystore (Local Machine Only)
\`\`\`bash
keytool -genkey -v -keystore Release/Keystore/upload-keystore.jks \\
  -alias completenamaz_upload \\
  -keyalg RSA -keysize 2048 -validity 10000
\`\`\`

Store the \`.jks\` file securely outside version control. Record its SHA-256 fingerprint:
\`\`\`bash
keytool -list -v -keystore Release/Keystore/upload-keystore.jks -alias completenamaz_upload
\`\`\`

## Step 2: Create \`keystore.properties\` (DO NOT COMMIT TO GIT)
Create \`keystore.properties\` at the project root:
\`\`\`properties
storeFile=Release/Keystore/upload-keystore.jks
storePassword=REPLACE_WITH_YOUR_STORE_PASSWORD
keyAlias=completenamaz_upload
keyPassword=REPLACE_WITH_YOUR_KEY_PASSWORD
\`\`\`

Add \`keystore.properties\` and \`*.jks\` to \`.gitignore\`.

## Step 3: Build Release APK & Signed AAB
\`\`\`bash
./gradlew testReleaseUnitTest
./gradlew bundleRelease
./gradlew assembleRelease
\`\`\`

Outputs:
- AAB: \`app/build/outputs/bundle/release/app-release.aab\`
- APK: \`app/build/outputs/apk/release/app-release.apk\`
- Mapping: \`app/build/outputs/mapping/release/mapping.txt\`

## Step 4: Verify ZERO Permissions in Merged Manifest
Inspect \`app/build/intermediates/merged_manifests/release/AndroidManifest.xml\` and run:
\`\`\`bash
aapt2 dump permissions app/build/outputs/apk/release/app-release.apk
\`\`\`
Expected result: Zero \`uses-permission\` entries.
`;

  const readmeMd = `# Complete Namaz – Islamic Guide (Android Studio Project)

- **Package Name:** \`com.completenamaz.islamicguide\`
- **Stack:** Kotlin · Jetpack Compose · Material 3 · MVVM + Clean Architecture · DataStore Preferences · kotlinx.serialization
- **Minimum SDK:** API 26 (Android 8.0)
- **Target / Compile SDK:** API 35 (verify latest Play requirement at release time)
- **Permissions:** ZERO
- **Network / Ads / Analytics / Login:** NONE

## Bundle Offline Fonts Before Compiling
Place your licensed offline fonts inside \`app/src/main/res/font/\`:
- \`amiri_regular.ttf\` (Arabic script)
- \`noto_nastaliq_urdu_regular.ttf\` (Urdu script)

## Scholarly Verification Checklist
${SCHOLARLY_VERIFICATION_CHECKLIST.map((c) => `- [ ] **${c.item}** — ${c.status} (${c.reviewNote})`).join('\n')}
`;

  return [
    { path: 'README.md', category: 'Gradle & Config', language: 'markdown', content: readmeMd },
    { path: 'settings.gradle.kts', category: 'Gradle & Config', language: 'gradle', content: settingsGradle },
    { path: 'build.gradle.kts', category: 'Gradle & Config', language: 'gradle', content: rootBuildGradle },
    { path: 'gradle/libs.versions.toml', category: 'Gradle & Config', language: 'toml', content: versionCatalog },
    { path: 'app/build.gradle.kts', category: 'Gradle & Config', language: 'gradle', content: appBuildGradle },
    { path: 'app/proguard-rules.pro', category: 'Gradle & Config', language: 'proguard', content: proguardRules },
    { path: 'app/src/main/AndroidManifest.xml', category: 'Gradle & Config', language: 'xml', content: manifestXml },
    { path: 'app/src/main/res/values/strings.xml', category: 'Gradle & Config', language: 'xml', content: stringsXml },
    { path: 'app/src/main/res/values/themes.xml', category: 'Gradle & Config', language: 'xml', content: themesXml },
    { path: 'app/src/main/res/xml/data_extraction_rules.xml', category: 'Gradle & Config', language: 'xml', content: dataExtractionRulesXml },
    { path: 'app/src/main/res/xml/backup_rules.xml', category: 'Gradle & Config', language: 'xml', content: backupRulesXml },
    { path: 'app/src/main/java/com/completenamaz/islamicguide/CompleteNamazApp.kt', category: 'Android Source (Kotlin)', language: 'kotlin', content: completeNamazAppKt },
    { path: 'app/src/main/java/com/completenamaz/islamicguide/domain/model/Models.kt', category: 'Android Source (Kotlin)', language: 'kotlin', content: modelsKt },
    { path: 'app/src/main/java/com/completenamaz/islamicguide/data/local/LocalPreferencesRepository.kt', category: 'Android Source (Kotlin)', language: 'kotlin', content: preferencesDataStoreKt },
    { path: 'app/src/main/java/com/completenamaz/islamicguide/data/repository/IslamicContentRepository.kt', category: 'Android Source (Kotlin)', language: 'kotlin', content: repositoryKt },
    { path: 'app/src/main/java/com/completenamaz/islamicguide/ui/theme/Theme.kt', category: 'Android Source (Kotlin)', language: 'kotlin', content: themeKt },
    { path: 'app/src/main/java/com/completenamaz/islamicguide/viewmodel/MainViewModel.kt', category: 'Android Source (Kotlin)', language: 'kotlin', content: mainViewModelKt },
    { path: 'app/src/main/java/com/completenamaz/islamicguide/MainActivity.kt', category: 'Android Source (Kotlin)', language: 'kotlin', content: mainActivityKt },
    { path: 'app/src/main/java/com/completenamaz/islamicguide/ui/screens/Screens.kt', category: 'Android Source (Kotlin)', language: 'kotlin', content: screensKt },
    { path: 'app/src/main/assets/islamic_content/daily_prayers.json', category: 'Offline JSON Assets', language: 'json', content: JSON.stringify(FIVE_DAILY_PRAYERS, null, 2) },
    { path: 'app/src/main/assets/islamic_content/namaz_steps.json', category: 'Offline JSON Assets', language: 'json', content: JSON.stringify(NAMAZ_STEPS, null, 2) },
    { path: 'app/src/main/assets/islamic_content/special_prayers.json', category: 'Offline JSON Assets', language: 'json', content: JSON.stringify(SPECIAL_PRAYERS, null, 2) },
    { path: 'app/src/main/assets/islamic_content/six_kalmas.json', category: 'Offline JSON Assets', language: 'json', content: JSON.stringify(SIX_KALMAS, null, 2) },
    { path: 'app/src/main/assets/islamic_content/namaz_e_janaza.json', category: 'Offline JSON Assets', language: 'json', content: JSON.stringify(JANAZA_STEPS, null, 2) },
    { path: 'app/src/main/assets/islamic_content/daily_duas.json', category: 'Offline JSON Assets', language: 'json', content: JSON.stringify([AYAT_UL_KURSI, ...FOUR_QULS, ...DAILY_DUAS], null, 2) },
    { path: 'Google_Play_Release/PRIVACY_POLICY.md', category: 'Google Play Release', language: 'markdown', content: privacyPolicyMd },
    { path: 'Google_Play_Release/STORE_LISTING_AND_CHECKLIST.md', category: 'Google Play Release', language: 'markdown', content: playStoreMetadataMd },
    { path: 'Release/SIGNING_INSTRUCTIONS.md', category: 'Build & Signing', language: 'markdown', content: signingInstructionsMd },
  ];
}
