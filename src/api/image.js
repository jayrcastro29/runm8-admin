import axios from './axios'

export async function uploadImage (data) {
	const response = await axios(
		`/contents/image/upload`,
    'POST',
    data
	)
	if(response.error){
		return { error: response.error.message, status: response.error.status }
  }
  
	return response.data
}

export const toBase64 = file => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.onerror = error => reject(error);
  reader.readAsDataURL(file);
});

export async function uploadImages ({ type, files }, iterator = 0, images = []) {
  if(iterator === files.length) return images
  const result = await toBase64(files[iterator]).catch(e => Error(e));
  
  if(result instanceof Error) return { error: result }

  const data = await uploadImage({ type, data: result })
  images.push(data);
  iterator++;
  return await uploadImages({ type, files }, iterator, images);
}

export async function deleteImage (id) {
	const response = await axios(
		`/contents/image/${id}`,
    'DELETE'
	)
	if(response.error){
		return { error: response.error.message, status: response.error.status }
  }
  
	return response.data
}