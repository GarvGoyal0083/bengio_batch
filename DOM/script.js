const POLICAD_QUESTION_DATA = "https://policad.s3.ap-south-1.amazonaws.com/Platform-Questions/web-dev/410/e089cdd6-3348-48af-87ae-26a58995b4dc.png";

const imageURL = POLICAD_QUESTION_DATA;


// Write your code here
const imageElem = document.getElementById("profile-pic");
imageElem.src = imageURL;
const postElem = document.getElementsByClassName("post-text")[0]
console.dir(postElem);
postElem.innerHTML = '<b>Hello</b>'