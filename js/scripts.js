

function caesarCipher(text, shift){

    const georgianAlphabet = "აბგდევზთიკლმნოპჟრსტუფქღყშჩცძწჭხჯჰ";

    const englishLower = "abcdefghijklmnopqrstuvwxyz";

    const englishUpper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    let result = "";

    for(let char of text){

        // ქართული

        if(georgianAlphabet.includes(char)){

            let index = georgianAlphabet.indexOf(char);

            let newIndex =
                (index + shift + georgianAlphabet.length)
                %
                georgianAlphabet.length;

            result += georgianAlphabet[newIndex];
        }

        // ინგლისური პატარა

        else if(englishLower.includes(char)){

            let index = englishLower.indexOf(char);

            let newIndex =
                (index + shift + 26)
                %
                26;

            result += englishLower[newIndex];
        }

        // ინგლისური დიდი

        else if(englishUpper.includes(char)){

            let index = englishUpper.indexOf(char);

            let newIndex =
                (index + shift + 26)
                %
                26;

            result += englishUpper[newIndex];
        }

        else{
            result += char;
        }
    }

    return result;
}

function encryptText(){

    let text = document.getElementById("textInput").value;

    let algorithm = document.getElementById("algorithm").value;

    if(algorithm === "caesar"){

        let shift = Number(document.getElementById("shiftInput").value);

        let encrypted = caesarCipher(text, shift);

        document.getElementById("result").innerText = encrypted;

        addToHistory(text, encrypted);
    }

    else if(algorithm === "vigenere"){

        let keyword = document.getElementById("keywordInput").value;

       let encrypted = vigenereCipher(text, keyword);

        document.getElementById("result").innerText = encrypted;
        addToHistory(text, encrypted);
    }
}

function decryptText(){

    let text = document.getElementById("textInput").value;

    let algorithm = document.getElementById("algorithm").value;

    if(algorithm === "caesar"){

        let shift = Number(document.getElementById("shiftInput").value);

        let decrypted = caesarCipher(text, -shift);

        document.getElementById("result").innerText = decrypted;
    }

    else if(algorithm === "vigenere"){

        let keyword = document.getElementById("keywordInput").value;

        let decrypted = vigenereCipher(text.toUpperCase(), keyword, true);

        document.getElementById("result").innerText = decrypted;
    }
}


function vigenereCipher(text, keyword, decrypt = false){

    const georgianAlphabet = "აბგდევზთიკლმნოპჟრსტუფქღყშჩცძწჭხჯჰ";

    const englishUpper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    const englishLower = "abcdefghijklmnopqrstuvwxyz";

    let result = "";

    let keywordIndex = 0;

    for(let i = 0; i < text.length; i++){

        let char = text[i];

        // ქართული

        if(georgianAlphabet.includes(char)){

            let textIndex = georgianAlphabet.indexOf(char);

            let keyChar =
                keyword[keywordIndex % keyword.length];

            let keyIndex =
                georgianAlphabet.indexOf(keyChar);

            if(keyIndex === -1){
                result += char;
                continue;
            }

            if(decrypt){
                keyIndex = -keyIndex;
            }

            let newIndex =
                (
                    textIndex
                    +
                    keyIndex
                    +
                    georgianAlphabet.length
                )
                %
                georgianAlphabet.length;

            result += georgianAlphabet[newIndex];

            keywordIndex++;
        }

        // ინგლისური დიდი

        else if(englishUpper.includes(char)){

            let textIndex = englishUpper.indexOf(char);

            let keyChar =
                keyword[keywordIndex % keyword.length]
                .toUpperCase();

            let keyIndex =
                englishUpper.indexOf(keyChar);

            if(decrypt){
                keyIndex = -keyIndex;
            }

            let newIndex =
                (textIndex + keyIndex + 26)
                %
                26;

            result += englishUpper[newIndex];

            keywordIndex++;
        }

        // ინგლისური პატარა

        else if(englishLower.includes(char)){

            let textIndex = englishLower.indexOf(char);

            let keyChar =
                keyword[keywordIndex % keyword.length]
                .toLowerCase();

            let keyIndex =
                englishLower.indexOf(keyChar);

            if(decrypt){
                keyIndex = -keyIndex;
            }

            let newIndex =
                (textIndex + keyIndex + 26)
                %
                26;

            result += englishLower[newIndex];

            keywordIndex++;
        }

        else{
            result += char;
        }
    }

    return result;
}
function updateInputs(){

    let algorithm = document.getElementById("algorithm").value;

    let shiftContainer = document.getElementById("shiftContainer");

    let keywordContainer = document.getElementById("keywordContainer");

    if(algorithm === "caesar"){

        shiftContainer.style.display = "block";

        keywordContainer.style.display = "none";
    }

    else if(algorithm === "vigenere"){

        shiftContainer.style.display = "none";

        keywordContainer.style.display = "block";
    }
}
updateInputs();
function copyResult(){

    let result = document.getElementById("result").innerText;

    navigator.clipboard.writeText(result);

    alert("Copied Successfully!");
}

function addToHistory(original, encrypted){

    let history = document.getElementById("history");

    let item = document.createElement("div");

    item.classList.add("history-item");

    item.innerText = `${original} → ${encrypted}`;

    history.prepend(item);
}

document.getElementById("fileInput")
.addEventListener("change", function(event){

    const file = event.target.files[0];

    if(file){

        const reader = new FileReader();

        reader.onload = function(e){

            fileContent = e.target.result;

            alert("File loaded successfully!");
        }

        reader.readAsText(file);
    }
});
