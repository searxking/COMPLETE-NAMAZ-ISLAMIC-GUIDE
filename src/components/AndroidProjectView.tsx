import React, { useMemo, useState } from 'react';
import JSZip from 'jszip';
import { Check, Copy, Download, FileCode2, FolderOpen, ShieldCheck } from 'lucide-react';
import { buildAndroidProjectFiles, ProjectFileEntry } from '../data/androidProjectFiles';
import { APP_ICON_IMAGE, HERO_COURTYARD_IMAGE, POSTURE_IMAGES } from '../data/namazData';

const ASSETS_TO_BUNDLE = [
  { url: APP_ICON_IMAGE, zipPath: 'Google_Play_Release/app_icon_512_source.jpg' },
  { url: HERO_COURTYARD_IMAGE, zipPath: 'Google_Play_Release/feature_graphic_source.jpg' },
  { url: POSTURE_IMAGES.qiyam, zipPath: 'app/src/main/res/drawable/posture_qiyam.jpg' },
  { url: POSTURE_IMAGES.ruku, zipPath: 'app/src/main/res/drawable/posture_ruku.jpg' },
  { url: POSTURE_IMAGES.sujood, zipPath: 'app/src/main/res/drawable/posture_sujood.jpg' },
  { url: POSTURE_IMAGES.qaada, zipPath: 'app/src/main/res/drawable/posture_qaada.jpg' },
];

export const AndroidProjectView: React.FC = () => {
  const files = useMemo(() => buildAndroidProjectFiles(), []);
  const [selectedPath, setSelectedPath] = useState(files[6]?.path || files[0].path); // AndroidManifest.xml default
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadMessage, setDownloadMessage] = useState<string | null>(null);

  const categories = ['All', 'Gradle & Config', 'Android Source (Kotlin)', 'Offline JSON Assets', 'Google Play Release', 'Build & Signing'];

  const filteredFiles = useMemo(() => {
    if (categoryFilter === 'All') return files;
    return files.filter((f) => f.category === categoryFilter);
  }, [files, categoryFilter]);

  const activeFile: ProjectFileEntry =
    files.find((f) => f.path === selectedPath) ?? filteredFiles[0] ?? files[0];

  const handleCopyFile = () => {
    navigator.clipboard?.writeText(activeFile.content).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }).catch(() => {});
  };

  const handleDownloadZip = async () => {
    setDownloading(true);
    setDownloadMessage(null);
    try {
      const zip = new JSZip();
      for (const file of files) {
        zip.file(file.path, file.content);
      }

      // Attempt to include local bundled generated image assets
      for (const asset of ASSETS_TO_BUNDLE) {
        try {
          const res = await fetch(asset.url);
          if (res.ok) {
            const blob = await res.blob();
            zip.file(asset.zipPath, blob);
          }
        } catch {
          // Continue exporting code even if an asset cannot be read
        }
      }

      // Placeholder folders for required local build outputs
      zip.file('Release/APK/README.txt', 'Run ./gradlew assembleRelease locally in Android Studio to generate signed app-release.apk here.\n');
      zip.file('Release/AAB/README.txt', 'Run ./gradlew bundleRelease locally in Android Studio to generate signed app-release.aab here.\n');
      zip.file('Release/Keystore/README.txt', 'Store your locally generated upload-keystore.jks here. Never commit it or expose passwords.\n');
      zip.file('Release/Mapping/README.txt', 'Copy app/build/outputs/mapping/release/mapping.txt here after release builds.\n');
      zip.file('app/src/main/res/font/README.txt', 'Add licensed offline TTF fonts: amiri_regular.ttf and noto_nastaliq_urdu_regular.ttf.\n');

      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'CompleteNamaz_AndroidStudio_Project.zip';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
      setDownloadMessage('Downloaded CompleteNamaz_AndroidStudio_Project.zip successfully.');
    } catch {
      setDownloadMessage('Could not create ZIP archive in this browser session.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="space-y-8 pb-8">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-[#E3DBC7] dark:border-[#1B4537] pb-6">
        <div>
          <p className="text-xs font-medium text-[#7A6329] dark:text-[#D4B263] mb-1.5">
            com.completenamaz.islamicguide · Kotlin · Jetpack Compose · Zero Permissions
          </p>
          <h1 className="font-display text-4xl font-semibold text-[#12261E] dark:text-[#F6F1E7]">
            Android Studio Project & Play Release Hub
          </h1>
          <p className="text-sm text-[#546A60] dark:text-[#A6BEB2] mt-1.5 max-w-2xl leading-relaxed">
            Browse and export the complete MVVM Clean Architecture Kotlin source project, Gradle version catalog, zero-permission manifest, offline JSON assets, Google Play documentation, and generated illustrations.
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadZip}
          disabled={downloading}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0F4C3A] hover:bg-[#16604A] text-white dark:bg-[#D4B263] dark:hover:bg-[#E0C278] dark:text-[#082119] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 self-start lg:self-auto"
        >
          <Download className="w-4 h-4" />
          {downloading ? 'Building ZIP…' : 'Download Project ZIP'}
        </button>
      </header>

      {downloadMessage && (
        <div className="bg-[#EFF5F1] dark:bg-[#10382B] border border-[#CFE0D6] dark:border-[#245A47] rounded-xl px-4 py-3 text-sm text-[#144332] dark:text-[#D4EFE2]">
          {downloadMessage}
        </div>
      )}

      {/* Honest Build Environment Notice */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-2xl p-5 flex items-start gap-3.5">
          <ShieldCheck className="w-5 h-5 text-[#0F4C3A] dark:text-[#D4B263] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-semibold text-[#142A21] dark:text-[#F5F0E6]">
              Ready & Exportable Right Here
            </h2>
            <p className="text-xs text-[#4C6258] dark:text-[#ABC0B5] mt-1 leading-relaxed">
              Kotlin Compose source files, DataStore persistence, zero-permission AndroidManifest.xml, Gradle version catalog, ProGuard rules, bundled JSON content, illustrations, Privacy Policy, Data Safety answers, Store Listing copy, and signing guide.
            </p>
          </div>
        </div>
        <div className="bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-2xl p-5 flex items-start gap-3.5">
          <FileCode2 className="w-5 h-5 text-[#9E7A26] dark:text-[#D4B263] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-semibold text-[#142A21] dark:text-[#F5F0E6]">
              Requires Local Android Studio / Keytool
            </h2>
            <p className="text-xs text-[#4C6258] dark:text-[#ABC0B5] mt-1 leading-relaxed">
              Because this is a browser-based web environment without Android SDK or Gradle, signed APK, signed AAB, `.jks` upload keystore, R8 mapping file, 8 real device screenshots, and licensed offline `.ttf` fonts must be generated locally using the included instructions.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Row */}
      <div className="flex items-center gap-1.5 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategoryFilter(cat)}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              categoryFilter === cat
                ? 'bg-[#0F4C3A] text-white border-[#0F4C3A] dark:bg-[#D4B263] dark:text-[#082119] dark:border-[#D4B263]'
                : 'bg-white dark:bg-[#0D2D23] border-[#E3DBC7] dark:border-[#1E4A3B] text-[#3E554B] dark:text-[#BFD1C7]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* File Explorer + Code Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-2xl p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-[#64786F] dark:text-[#98B2A5] px-2 pb-3 border-b border-[#EFEADF] dark:border-[#193F32]">
            <FolderOpen className="w-4 h-4" />
            <span>{filteredFiles.length} Project Files</span>
          </div>
          <div className="mt-2 space-y-1 max-h-[560px] overflow-y-auto pr-1">
            {filteredFiles.map((file) => {
              const selected = file.path === activeFile.path;
              return (
                <button
                  key={file.path}
                  type="button"
                  onClick={() => setSelectedPath(file.path)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#0F4C3A] text-white dark:bg-[#D4B263] dark:text-[#082119]'
                      : 'text-[#233830] dark:text-[#DCE6E0] hover:bg-[#F5F1E8] dark:hover:bg-[#133D30]'
                  }`}
                >
                  <p className="font-mono text-[11.5px] truncate">{file.path}</p>
                  <p className={`text-[11px] mt-0.5 ${selected ? 'opacity-85' : 'text-[#6A7C73] dark:text-[#91AAA0]'}`}>
                    {file.category}
                  </p>
                </button>
              );
            })}
          </div>
        </aside>

        <section className="lg:col-span-8 bg-[#082119] text-[#EAE4D7] border border-[#1B4A3A] rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#0C2E23] border-b border-[#1A4637]">
            <div className="min-w-0">
              <p className="font-mono text-xs text-[#E8CF8B] truncate">{activeFile.path}</p>
              <p className="text-[11px] text-[#9EB9AC] mt-0.5">{activeFile.category}</p>
            </div>
            <button
              type="button"
              onClick={handleCopyFile}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#144434] hover:bg-[#1C5844] text-xs font-medium text-[#F4EFE6] transition-colors shrink-0 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#E8CF8B]" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <pre className="p-5 text-xs font-mono leading-relaxed overflow-auto max-h-[560px] text-[#E6E0D3]">
            <code>{activeFile.content}</code>
          </pre>
        </section>
      </div>
    </div>
  );
};
