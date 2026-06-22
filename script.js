const translateBtn = document.getElementById("translateBtn");

translateBtn.addEventListener("click", async () => {
    const text = document.getElementById("inputText").value;
    const sourceLang = document.getElementById("sourceLang").value;
    const targetLang = document.getElementById("targetLang").value;
    const outputText = document.getElementById("outputText");

    if (!text.trim()) {
        alert("Please enter text");
        return;
    }

    try {
        const response = await fetch(
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLang}|${targetLang}`
        );

        const data = await response.json();

        outputText.value = data.responseData.translatedText;
    } catch (error) {
        outputText.value = "Translation failed!";
        console.error(error);
    }
});