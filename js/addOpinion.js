/*
 * Processing of the opinion form (route addOpinion).
 * Reads the fields, stores the opinion in localStorage and goes to the opinions.
 */
export default function processOpnFrmData(event) {
    //1. prevent the normal sending of the form (page reload)
    event.preventDefault();

    const frm = event.target;

    //2. read the data from the form
    const newOpinion = {
        name: document.getElementById("nameElm").value.trim(),
        email: document.getElementById("emailElm").value.trim(),
        imageUrl: document.getElementById("imageElm").value.trim(),
        keywords: document.getElementById("keywordsElm").value.trim(),
        agree: frm.elements["agree"].value,
        isParent: document.getElementById("parentElm").checked,
        comment: document.getElementById("opnElm").value.trim(),
        created: new Date()
    };

    //3. verify the data
    if (newOpinion.name === "" || newOpinion.comment === "") {
        window.alert("Please, enter both your name and opinion");
        return;
    }

    //4. add the opinion to the array in localStorage
    let opinions = [];
    if (localStorage.myBlogOpinions) {
        opinions = JSON.parse(localStorage.myBlogOpinions);
    }
    opinions.push(newOpinion);
    localStorage.myBlogOpinions = JSON.stringify(opinions);

    //5. go to the opinions
    window.location.hash = "#opinions";
}
