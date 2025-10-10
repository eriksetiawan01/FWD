<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Form Nilai Ujian</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<div class="container">
    <h2>Form Nilai Ujian</h2>

    <form method="POST">
        <label for="nama">Nama:</label>
        <input type="text" name="nama" id="nama" placeholder="Masukan Nama" required>

        <label for="email">Email:</label>
        <input type="email" name="email" id="email" placeholder="Masukan Email" required>

        <label for="nilai">Nilai Ujian:</label>
        <input type="number" name="nilai" id="nilai" placeholder="Masukan Nilai (0-100)" required>

        <input type="submit" value="Kirim">
    </form>

    <?php
    if ($_SERVER["REQUEST_METHOD"] == "POST") {
        $nama = htmlspecialchars($_POST['nama']);
        $email = htmlspecialchars($_POST['email']);
        $nilai = (int) $_POST['nilai'];

        // Struktur kendali
        if ($nilai > 70) {
            $status = "Lulus";
            $class = "lulus";
        } else {
            $status = "Remedial";
            $class = "remedial";
        }

        echo "<div class='hasil $class'>";
        echo "<h3>Hasil Penilaian</h3>";
        echo "<p><strong>Nama:</strong> $nama</p>";
        echo "<p><strong>Email:</strong> $email</p>";
        echo "<p><strong>Nilai:</strong> $nilai</p>";
        echo "<strong>Status: $status</strong>";
        echo "</div>";
    }
    ?>
</div>

</body>
</html>
