// The public Web3Forms form key selects the recipient independently of sales.
export async function submitReview(fields, accessKey, request = fetch) {
  const {name, company, product, rating, review, website} = fields;
  if (website || !name?.trim() || !review?.trim() || ![1,2,3,4,5].includes(rating))
    return 'invalid';
  if (!accessKey?.trim()) return 'preview';
  return deliverForm(accessKey, {
    subject: 'Techone Heaters | Private customer feedback',
    from_name: 'Techone Heaters Reviews',
    name: name.trim(), company: company?.trim() || 'Not provided', product,
    rating: rating + ' / 5', message: review.trim()
  }, request);
}

export async function deliverForm(accessKey, payload, request = fetch) {
  if (!accessKey?.trim()) return 'denied';
  try {
    const response = await request('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      signal: AbortSignal.timeout(20000),
      body: JSON.stringify({...payload, access_key: accessKey.trim()})
    });
    if (response.status === 429) return 'limited';
    if ([401,403].includes(response.status)) return 'denied';
    if (response.status >= 500) return 'unavailable';
    const data = await response.json();
    return response.ok && data?.success === true ? 'accepted' : 'rejected';
  } catch (error) {
    if (error.name === 'TimeoutError') return 'timeout';
    return error.name === 'SyntaxError' ? 'unavailable' : 'network';
  }
}
