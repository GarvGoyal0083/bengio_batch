const URL = ""

async function getData() {
    const res = await fetch(URL);
    console.log(res);
}