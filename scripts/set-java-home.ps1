# Set JAVA_HOME for Allure CLI (run after installing JDK/JRE)
# Usage: .\scripts\set-java-home.ps1   (or: powershell -ExecutionPolicy Bypass -File scripts\set-java-home.ps1)

$searchPaths = @(
    "C:\Program Files\Microsoft\jdk-*",
    "C:\Program Files\Java\jdk-*",
    "C:\Program Files\Eclipse Adoptium\jdk-*",
    "C:\Program Files\Java\jre*",
    "C:\Program Files (x86)\Java\jdk-*"
)

$javaHome = $null
foreach ($pattern in $searchPaths) {
    $dirs = Get-ChildItem $pattern -ErrorAction SilentlyContinue -Directory
    if ($dirs) {
        $javaHome = $dirs[0].FullName
        break
    }
}

if (-not $javaHome) {
    Write-Host "No JDK/JRE found in common locations. Install Java first:"
    Write-Host "  winget install Microsoft.OpenJDK.17"
    Write-Host "  (Run PowerShell as Administrator and click Yes on the UAC prompt)"
    Write-Host ""
    Write-Host "Then run this script again, or set JAVA_HOME manually:"
    Write-Host "  [Environment]::SetEnvironmentVariable('JAVA_HOME', 'C:\Program Files\Microsoft\jdk-17.0.18.8', 'User')"
    exit 1
}

# Set for current session
$env:JAVA_HOME = $javaHome
$env:Path = "$javaHome\bin;$env:Path"

# Set permanently for user
[Environment]::SetEnvironmentVariable("JAVA_HOME", $javaHome, "User")
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
if ($userPath -notlike "*$javaHome\bin*") {
    [Environment]::SetEnvironmentVariable("Path", "$javaHome\bin;$userPath", "User")
}

Write-Host "JAVA_HOME set to: $javaHome"
Write-Host "Java version: $( & "$javaHome\bin\java.exe" -version 2>&1 | Select-Object -First 1 )"
Write-Host "Restart the terminal (or Cursor) for all apps to see JAVA_HOME."
