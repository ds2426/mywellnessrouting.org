window.addEventListener('DOMContentLoaded', () => {

    // get params
    function getURLParameter(name) {
        let query = window.location.search.substring(1);
        let vars = query.split("&");

        for (let i = 0; i < vars.length; i++) {
            let pair = vars[i].split("=");
            if (pair[0] === name) {
                return decodeURI(pair[1]);
            }
        }

        return "";
    }

    const wordIn = document.querySelectorAll('.in')
    const stateEl = document.querySelectorAll('.state')

    if (getURLParameter('state') === '') {
        wordIn.forEach(w => w.style.display = 'none')
    } else {
        wordIn.forEach(w => w.style.display = 'inline')
        stateEl.forEach(el => el.textContent = getURLParameter('state'))
    }


    const dateElem = document.querySelector('.js-date');
    const shortMonths = ["Jan", "Feb", "Mar", "Apr", "May", "June", "July", "Aug",
        "Sep", "Oct", "Nov", "Dec"
    ];

    let currentDate = new Date();
    let month = currentDate.getMonth()
    let day = currentDate.getDay()
    let date = currentDate.getDate()
    let years = currentDate.getFullYear()
    dateElem.textContent = `${shortMonths[month]} ${date - 2}, ${years}` // May 18, 2021
})