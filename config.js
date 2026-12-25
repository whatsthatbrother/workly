// The one place to change when an app has a new release: its version, tag and file names.
window.WORKLY = {
  apps: {
    pdfly: {
      version: "0.24.0",
      tag: "v0.24.0",
      releases: "https://github.com/whatsthatbrother/brother-pdfly/releases",
      // A file still at an older release: its own version. Remove the line once the new file is out.
      older: { dmg: "0.23.2" },
      files: {
        setup: "brother-workly-office-setup-0.24.0-online.exe",
        offline: "brother-workly-office-setup-0.24.0-offline.exe",
        msi: "brother-pdfly-0.24.0-windows-x64.msi",
        zip: "brother-pdfly-0.24.0-windows-x64-portable.zip",
        appimage: "brother-pdfly-0.24.0-linux-x86_64.AppImage",
        deb: "brother-pdfly-0.24.0-linux-x86_64.deb",
        rpm: "brother-pdfly-0.24.0-linux-x86_64.rpm",
        dmg: "brother-pdfly-0.23.2-macos-universal.dmg"
      }
    }
  }
};
