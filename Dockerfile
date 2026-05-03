# Menggunakan JRE yang ringan dan kompatibel dengan arsitektur ARM STB
FROM eclipse-temurin:17-jre-alpine

# Folder kerja di dalam container
WORKDIR /app

# Copy file .jar hasil build (pastikan namanya sesuai dengan yang ada di folder target)
COPY target/*.jar app.jar

# Perintah untuk menjalankan aplikasi
ENTRYPOINT ["java", "-Xmx512M", "-jar", "app.jar"]