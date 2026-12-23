/* Google Sign-In (Google Identity Services) */
const CLIENT_ID = "190601933953-c648isf0qp7mdbl9eqa0v4ldi00phpsd.apps.googleusercontent.com";

const getUser = () => JSON.parse(sessionStorage.getItem("blogUser"));

//writes the name of the signed in user to the author fields of the current form
export function fillAuthor() {
    const user = getUser();
    if (!user) return;
    document.querySelectorAll("[data-author]").forEach(elm => elm.value = elm.defaultValue = user.name);
    document.querySelectorAll("[data-email]").forEach(elm => elm.value = elm.defaultValue = user.email);
}

function updateSignIn() {
    const user = getUser();
    document.getElementById("signInButton").classList.toggle("hiddenElm", !!user);
    document.getElementById("signedIn").classList.toggle("hiddenElm", !user);
    document.getElementById("userName").textContent = user ? user.name : "";
    fillAuthor();
}

//the credential is a JWT token, its middle part is base64url encoded JSON in UTF-8
function onCredential(response) {
    const base64 = response.credential.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const bytes = Uint8Array.from(atob(base64), c => c.charCodeAt(0));
    const { name, email } = JSON.parse(new TextDecoder().decode(bytes));
    sessionStorage.setItem("blogUser", JSON.stringify({ name, email }));
    updateSignIn();
}

export function initSignIn() {
    document.getElementById("signOutButton").onclick = () => {
        sessionStorage.removeItem("blogUser");
        if (window.google) window.google.accounts.id.disableAutoSelect();
        document.querySelectorAll("[data-author], [data-email]").forEach(elm => elm.value = elm.defaultValue = "");
        updateSignIn();
    };
    updateSignIn();

    window.addEventListener("load", () => {
        if (!window.google) return;
        window.google.accounts.id.initialize({
            client_id: CLIENT_ID,
            callback: onCredential,
            auto_select: false
        });
        window.google.accounts.id.disableAutoSelect();
        window.google.accounts.id.renderButton(
            document.getElementById("signInButton"),
            {
                type: "standard",
                theme: "filled_blue",
                text: "signin_with",
                shape: "rectangular"
            }
        );
    });
}