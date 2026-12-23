/* Route handlers for the articles from the server and their comments */
import Mustache from "./mustache.js";
import { request, BLOG_TAG } from "./api.js";
import ArticleFormsHandler from "./articleFormsHandler.js";
import { fillAuthor } from "./google.js";

const ARTICLES_PER_PAGE = 20;
const COMMENTS_PER_PAGE = 10;
const formsHandler = new ArticleFormsHandler();

function render(targetElm, templateId, data) {
    document.getElementById(targetElm).innerHTML =
        Mustache.render(document.getElementById(templateId).innerHTML, data);
}

const toPage = value => Math.max(parseInt(value) || 1, 1);

//content can be HTML written by anybody, so remove the dangerous parts
function sanitize(html) {
    const doc = new DOMParser().parseFromString(html || "", "text/html");
    doc.querySelectorAll("script, style, iframe, object, embed, form, meta, link").forEach(e => e.remove());
    doc.querySelectorAll("*").forEach(elm => [...elm.attributes].forEach(a => {
        if (a.name.startsWith("on") || /^\s*javascript:/i.test(a.value)) elm.removeAttribute(a.name);
    }));
    return doc.body.innerHTML;
}

const visibleTags = tags => (tags || []).filter(t => t !== BLOG_TAG).join(", ");

//GET + error page; the answer is ignored if the user has already left the page
function get(targetElm, path, onOk) {
    const hash = window.location.hash;
    const current = () => hash === window.location.hash;
    request("GET", path, null,
        data => current() && onOk(data),
        message => current() && render(targetElm, "template-articles-error", { errMessage: message }));
}

export function fetchAndDisplayArticles(targetElm, pageFromHash) {
    const page = toPage(pageFromHash);
    const offset = (page - 1) * ARTICLES_PER_PAGE;

    get(targetElm, `/article?tag=${BLOG_TAG}&max=${ARTICLES_PER_PAGE}&offset=${offset}`, data => {
        const pageCount = Math.max(Math.ceil(data.meta.totalCount / ARTICLES_PER_PAGE), 1);
        const articles = data.articles.map(a => ({
            ...a, detailLink: `#article/${a.id}/${page}`, content: "<p>Loading...</p>"
        }));
        render(targetElm, "template-articles", {
            articles,
            currPage: page,
            pageCount,
            prevPage: page > 1 ? page - 1 : null,
            nextPage: page < pageCount ? page + 1 : null
        });
        //the list has no content, so it is requested separately for each article
        articles.forEach(article => {
            const show = html => {
                const elm = document.getElementById(`content-${article.id}`);
                if (elm) elm.innerHTML = html;
            };
            request("GET", `/article/${article.id}`, null,
                full => show(sanitize(full.content)),
                () => show("<p>Content is not available.</p>"));
        });
    });
}

export function showArticle(targetElm, id, pageFromHash, commentPageFromHash) {
    const page = toPage(pageFromHash);
    get(targetElm, `/article/${id}`, article => {
        render(targetElm, "template-article-detail", {
            ...article,
            content: sanitize(article.content),
            tags: visibleTags(article.tags),
            backLink: `#articles/${page}`,
            editLink: `#artEdit/${id}/${page}`,
            deleteLink: `#artDelete/${id}/${page}`
        });
        showComments(id, page, toPage(commentPageFromHash));
    });
}

function showComments(id, page, commentPage) {
    const offset = (commentPage - 1) * COMMENTS_PER_PAGE;
    get("comments", `/article/${id}/comment?max=${COMMENTS_PER_PAGE}&offset=${offset}`, data => {
        const total = data.meta.totalCount;
        const pageCount = Math.max(Math.ceil(total / COMMENTS_PER_PAGE), 1);
        const link = p => `#article/${id}/${page}/${p}`;
        render("comments", "template-comments", {
            comments: data.comments.map(c => ({
                ...c, date: c.dateCreated ? new Date(c.dateCreated).toLocaleString() : ""
            })),
            currPage: commentPage,
            pageCount,
            prevLink: commentPage > 1 ? link(commentPage - 1) : null,
            nextLink: commentPage < pageCount ? link(commentPage + 1) : null
        });

        const form = document.getElementById("commentForm");
        const button = document.getElementById("btAddComment");
        const toggle = () => {
            form.classList.toggle("hiddenElm");
            button.classList.toggle("hiddenElm");
        };
        button.onclick = () => { toggle(); fillAuthor(); };
        document.getElementById("btCancelComment").onclick = toggle;

        form.onsubmit = event => {
            event.preventDefault();
            const comment = {
                author: form.elements.author.value.trim(),
                text: form.elements.text.value.trim()
            };
            if (!comment.text) return;
            request("POST", `/article/${id}/comment`, comment, () => {
                //go to the last page, where the new comment is
                const last = Math.ceil((total + 1) / COMMENTS_PER_PAGE);
                if (last === commentPage) showComments(id, page, commentPage);
                else window.location.hash = link(last);
            }, message => window.alert(message));
        };
    });
}

function showForm(targetElm, data, artId, page) {
    render(targetElm, "template-article-form", data);
    formsHandler.assignForm("articleForm", artId, page);
    fillAuthor();
}

export function editArticle(targetElm, id, pageFromHash) {
    const page = toPage(pageFromHash);
    get(targetElm, `/article/${id}`, article => showForm(targetElm, {
        ...article,
        tags: visibleTags(article.tags),
        formTitle: "Edit article",
        submitTitle: "Save article",
        backLink: `#article/${id}/${page}`
    }, id, page));
}

export function insertArticle(targetElm) {
    showForm(targetElm, { formTitle: "Add article", submitTitle: "Publish article", backLink: "#articles/1" },
        undefined, 1);
}

export function deleteArticle(targetElm, id, pageFromHash) {
    const page = toPage(pageFromHash);
    //replace() so that the browser Back button does not run the deleting again
    const go = hash => window.location.replace(hash);
    if (!window.confirm("Do you really want to delete this article?")) {
        go(`#article/${id}/${page}`);
        return;
    }
    request("DELETE", `/article/${id}`, null,
        () => go(`#articles/${page}`),
        message => render(targetElm, "template-articles-error", { errMessage: message }));
}
