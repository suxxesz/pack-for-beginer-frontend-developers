const makeRequest = async (url ,onSuccess) => {
    return new Promise((resolve) => {
        resolve('Ура , сотсояние fulfilled')
    })
}


const sellerId = 154

try {
    const seller = await makeRequest(`${sellerId}`)
    const firstProductId = seller.productIds[0]

    const product = await makeRequest(`${firstProductId}`)
    const firstReviewId = product.reviewIds[0]

    const review = await makeRequest(`${firstReviewId}`)
    const authorName = review.author.name
}
catch(error) {
    console.warn(error)
}