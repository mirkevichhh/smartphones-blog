/*
 * Routes definition and handling for paramHashRouter
 */

import Mustache from "./mustache.js";
import processOpnFrmData from "./addOpinion.js";
import { fetchAndDisplayArticles, showArticle, editArticle, insertArticle, deleteArticle } from "./articles.js";
import { fillAuthor } from "./google.js";

//our own articles: the templates template-article1 ... template-article3 are in index.html
const ownArticleRoutes = ["article1", "article2", "article3"].map(name => ({
    hash: name,
    target: "router-view",
    getTemplate: (targetElm) =>
        document.getElementById(targetElm).innerHTML =
            document.getElementById("template-" + name).innerHTML
}));

//an array, defining the routes
export default [
    {
        hash: "welcome",
        target: "router-view",
        getTemplate: (targetElm) =>
            document.getElementById(targetElm).innerHTML =
                document.getElementById("template-welcome").innerHTML
    },
    ...ownArticleRoutes,
    {
        //articles from the server, e.g. #articles/2 means page 2
        hash: "articles",
        target: "router-view",
        getTemplate: fetchAndDisplayArticles
    },
    { hash: "article", target: "router-view", getTemplate: showArticle },
    { hash: "artEdit", target: "router-view", getTemplate: editArticle },
    { hash: "artInsert", target: "router-view", getTemplate: insertArticle },
    { hash: "artDelete", target: "router-view", getTemplate: deleteArticle },
    {
        hash: "opinions",
        target: "router-view",
        getTemplate: createHtml4opinions
    },
    {
        hash: "addOpinion",
        target: "router-view",
        getTemplate: (targetElm) => {
            document.getElementById(targetElm).innerHTML =
                document.getElementById("template-addOpinion").innerHTML;
            document.getElementById("opnFrm").onsubmit = processOpnFrmData;
            fillAuthor();
        }
    }
];

/*
 * Opinions: reads them from localStorage and renders them with the Mustache template
 */
function createHtml4opinions(targetElm) {
    let opinions = [];

    if (localStorage.myBlogOpinions) {
        opinions = JSON.parse(localStorage.myBlogOpinions);
    }

    //Mustache is logic-less, so the displayed values are prepared here (the stored data stay unchanged)
    const opinionsView = opinions.map(opinion => ({
        ...opinion,
        createdDate: new Date(opinion.created).toDateString(),
        parentMessage: opinion.isParent ? "I am a parent." : "I am not a parent."
    }));

    document.getElementById(targetElm).innerHTML = Mustache.render(
        document.getElementById("template-opinions").innerHTML,
        opinionsView
    );
}

