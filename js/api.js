/* Common things for the communication with the server (XMLHttpRequest) */
export const URL_BASE = "https://wt.kpi.fei.tuke.sk/api";
export const BLOG_TAG = "illiaSmartphones26"; //marks the articles of this blog

export function request(method, path, body, onOk, onError) {
    const ajax = new XMLHttpRequest();
    ajax.addEventListener("load", () => {
        if (ajax.status >= 200 && ajax.status < 300) { //200 OK, 201 Created, 204 No Content
            onOk(ajax.responseText ? JSON.parse(ajax.responseText) : null);
        } else {
            onError(`Server error: ${ajax.status} ${ajax.statusText}`);
        }
    });
    ajax.addEventListener("error", () => onError("The server could not be reached."));
    ajax.open(method, URL_BASE + path, true);
    if (body) ajax.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
    ajax.send(body ? JSON.stringify(body) : null);
}
