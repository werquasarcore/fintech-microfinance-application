@echo off
@setlocal

set ERROR_CODE=0

@REM Find project base directory
set "DIRNAME=%~dp0"
if "%DIRNAME%" == "" set "DIRNAME=."
set "MAVEN_PROJECTBASEDIR=%DIRNAME%"

@REM Create wrapper directory if missing
if not exist "%MAVEN_PROJECTBASEDIR%\.mvn\wrapper" (
    mkdir "%MAVEN_PROJECTBASEDIR%\.mvn\wrapper"
)

@REM Determine if wrapper jar is present
set "WRAPPER_JAR=%MAVEN_PROJECTBASEDIR%\.mvn\wrapper\maven-wrapper.jar"

@REM If jar is missing, download it automatically using PowerShell
if not exist "%WRAPPER_JAR%" (
    echo [INFO] Downloading Maven Wrapper jar...
    powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; (New-Object Net.WebClient).DownloadFile('https://repo.maven.apache.org/maven2/org/apache/maven/wrapper/maven-wrapper/3.2.0/maven-wrapper-3.2.0.jar', '%WRAPPER_JAR%')"
    if errorlevel 1 (
        echo [ERROR] Failed to download maven-wrapper.jar. Please ensure internet access.
        exit /B 1
    )
)

@REM Execute Maven Wrapper using the correct Classpath and Main Class
if exist "%WRAPPER_JAR%" (
    java -classpath "%WRAPPER_JAR%" org.apache.maven.wrapper.MavenWrapperMain %*
) else (
    echo [ERROR] maven-wrapper.jar not found!
    set ERROR_CODE=1
)

:end
@endlocal & set ERROR_CODE=%ERROR_CODE%
exit /B %ERROR_CODE%
