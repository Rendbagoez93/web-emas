import testimonials from '~/data/mock/testimonials.json'

export function useTestimonials() {
  return useAsyncData<Testimonial[]>('testimonials', async () => testimonials as Testimonial[])
}
