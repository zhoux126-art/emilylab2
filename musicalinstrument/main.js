
const notes = {
    a: "C4",
    b: "D4",
    c: "E4",
    d: "G4"
};

let synth;

async function playSound(event) {

    const key = event.key.toLowerCase();

    if (!notes[key]) return;

    await Tone.start();

    if (!synth) {
        synth = new Tone.Synth().toDestination();
    }

    synth.triggerAttackRelease(notes[key], "8n");

    const note = document.getElementById(key);

    note.classList.add("active");

    setTimeout(() => {
        note.classList.remove("active");
    }, 250);
}

document.addEventListener("keydown", playSound);
