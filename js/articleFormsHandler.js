import { request, BLOG_TAG } from "./api.js";

/* Handles the form for adding (POST) and editing (PUT) of an article */
export default class ArticleFormsHandler {
    //artId is undefined for a new article
    assignForm(formId, artId, page) {
        const form = document.getElementById(formId);
        form.onsubmit = event => {
            event.preventDefault();
            this.send(form, artId, page);
        };
    }

    send(form, artId, page) {
        const value = name => form.elements[name].value.trim();
        const tags = value("tags").split(",").map(t => t.trim()).filter(t => t && t !== BLOG_TAG);
        const article = {
            title: value("title"),
            content: value("content"),
            author: value("author"),
            tags: [...tags, BLOG_TAG] //the hidden tag is added automatically
        };
        if (value("imageLink")) article.imageLink = value("imageLink");

        if (!article.title || !article.content) {
            window.alert("Title and content are mandatory.");
            return;
        }

        request(artId ? "PUT" : "POST", artId ? `/article/${artId}` : "/article", article,
            saved => window.location.hash = `#article/${artId || saved.id}/${page}`,
            message => window.alert(message));
    }
}
