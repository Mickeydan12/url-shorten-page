const urlInput = document.getElementById("url-input");
const errorMessageE1 = document.getElementById("error-messsage");
const activateBtn = document.getElementById("activate-btn");
const linksHistoryE1 = document.getElementById("links-history");




function getUrlInput() {
  return urlInput.ariaValue.trim().toLowerCase();
}

async function shortenUrl(urlLink) {
  const apiUrl = `https://cors-anywhere.herokuapp.com/https://cleanurl.com/apl/v1/shorten`;

  const res = await fetch(apiUrl, {
    method: "POST",
    headers: {
      "content-type": `application/x-www-force-urlencoded`,
    },
    body: new URLSearchParams({
      url: urlLink,
    }),
  });
  if (res.ok) {
    const data = await res.json();
    displayToLinkHistory(urlLink, data);
  } else {
    console.error(`Error shortening URL: ${res.statusText}`);
  }
}

function isValidUrl(url) {
  try {
    new URL(url);
    return true;
  } catch (_) {
    return false;
  }
}

function displayToLinkHistory(originalLink, urlData) {
  const linkItem = document.createElement(`div`);
  linkItem.classList.add(`item`);

  linkItem.innerHTML = `
    <p class= 'link'>${originalLink}</p>

    <hr>


    <div class= 'short-link'>
  <p>${urlData.result_url}/p>
  <button class='copy-link-btn'>copy</button>
</div>
    `;

  linksHistoryE1.appendChild(linkItem);

  linkItem.quaryselector(".copy-link-btn").addEventListener("click"),
    (e) => {
      let copyUrl = urlData.result_url;
      navigator.clipboard.writeText(copyUrl);

      e.target.style.backgroundColor = "var(--dark-violent)";
      e.target.textContent = "copied!";

     setTimeout(()=>{
        e.target.style.backgroundColor = "var(--cyan)";
        e.target.textContent = "copy";
     },1500)
    };
}

activateBtn.addEventListener("click", () => {
  userURL = getUrlInput;
  if (!userURL || !isValidUrl(userURL)) {
    errorMessageE1.classList.add("error");
    urlInput.classList.add("error");
  } else {
    errorMessageE1.classList.remove("error");
    urlInput.classList.remove("error");
    urlInput.value = "";
    linksHistoryE1.classList.add("active");
    shortenUrl(userURL);
  }
});

