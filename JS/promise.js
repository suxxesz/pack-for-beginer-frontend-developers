const makeRequest = (url ,onSuccess) => {
    return new Promise((resolve) => {
        resolve('Ура , сотсояние fulfilled')
    })
}


const sellerId = 154

makeRequest(`${sellerId}`)
    .then((seller) => {
    const firstProductId = seller.productIds[0]

    return makeRequest(`${firstProductId}`)
    })
    .then((product) => {
        const firstReviewId = product.reviewsIds[0]
    return makeRequest(`${firstReviewId}`)
    })
    .then((review) => {
        const authorName = review.author.name
    })
    .catch((error) => {
        console.log(error)
    }
    )