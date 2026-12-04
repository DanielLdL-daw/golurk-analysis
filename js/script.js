let reviews = [
    


]




function addReview() {
    const reviewForm = document.getElementById("review-form");
    reviewForm.addEventListener("submit", addReviewToArray);
}

function addReviewToArray(event) {
    event.preventDefault();
    const review = event.target.review.value.trim();

    reviews.push(
        {
            text: review,
            liked:0
        }
    )

    console.log(reviews);
    showReview();

}

function showReview() {
    const reviewListContainer = document.getElementById("review-container");

    let allReviews = "";

    for (let i = 0; i < reviews.length; i++) {
        allReviews += `
        <div class="review-list-card">
            <p>${reviews[i].text}</p>
            <p>Liked by: ${reviews[i].liked} people</p>
            <button onclick="addLiked(${i})">Like</button>
            <button onclick="removeReview(${i})">Borra Eso</button>
        </div>
        `
        
    }

    reviewListContainer.innerHTML = allReviews;
}

function addLiked(id){

    reviews[id].liked++;

    showReview();

}

function removeReview(id){


    
    if(reviews.length==1 || reviews[id]==1){reviews.splice(id)};


    reviews.splice(id,id);

    showReview();

}

addReview();


