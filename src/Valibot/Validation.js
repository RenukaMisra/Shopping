import { object, string, minLength, url, transform } from 'valibot';

export const productSchema = object({
  title: string([
    minLength(3, 'Title is required')
  ]),
  price: string([
    minLength(1, 'Price is required'),
    transform((input) => Number(input))
  ]),
  category: string([
    minLength(3, 'Category is required')
  ]),
  image: string([
    url('Enter a valid image URL')
  ]),
  description: string([
    minLength(10, 'Description is required')
  ])
});



