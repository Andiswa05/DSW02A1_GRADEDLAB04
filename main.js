document.getElementById("compare-btn").addEventListener("click", compareText);
document.getElementById("clear-btn").addEventListener("click", clearText);

function compareText() {
    const expected = document.getElementById("expected").value;
    const actual = document.getElementById("actual").value;
    const result = document.getElementById("result");

    result.innerHTML = "";
    result.className = "";

    if(expected.trim() === "" && actual.trim() === "") {
        alert("Please enter in both areas.");
        return;
    }

    const expectedLines = expected.split("\n");
    const actualLines = actual.split("\n");
    let differencesFound = false;

    if(expectedLines.length !== actualLines.length) {
        const li = document.createElement("li");
        li.textContent = `Line count differs: Expected ${expectedLines.length}, Actual ${actualLines.length}`;
        result.appendChild(li);
        differencesFound = true;
    }

    const maxLines = Math.max(expectedLines.length, actualLines.length);
    for(let i = 0; i < maxLines; i++) {
        if(expectedLines[i] !== actualLines[i]) {
            li.textContent = `Line ${i + 1} differs:\nExpected: ${expectedLines[i] || ""}\nActual: ${actualLines[i] || ""}`;
            result.appendChild(li);
            differencesFound = true;
        }
    }

    if(differencesFound) {
        result.classList.add("change");

        const message = document.createElement("p");
        message.textContent = "Texts are different.";
        result.prepend(message);
    }
    else {
        const li = document.createElement("li");
        li.textContent = "No diffrences found in the text.";
        result.appendChild(li);
        result.classList.add("nochange");
    }
}

function clearText() {
    document.getElementById("expected").value = "";
    document.getElementById("actual").value = "";
    document.getElementById("result").innerHTML = "";
}