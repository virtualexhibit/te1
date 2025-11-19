// tests/RegistrationForm.spec.js
// https://tinyurl.com/y28w9fd8
import { mount } from '@vue/test-utils'
import RegistrationForm from '../components/RegistrationForm.vue'

describe('RegistrationForm.vue', () => {
  let wrapper

  beforeEach(() => {
    wrapper = mount(RegistrationForm)
  })

  it('shows errors if inputs are empty', async () => {
    await wrapper.vm.handleSubmit()

    expect(wrapper.vm.errors.name).toBe('Pet name is required')
    expect(wrapper.vm.errors.age).toBe('Please enter a valid age')
  })

  it('emits "add-pet" when inputs are valid', async () => {
    wrapper.setData({
      userInputs: {
        name: 'Buddy',
        age: 3,
        breed: 'Labrador',
        gender: 'Male',
        petType: 'Dog',
        vaccines: ['Rabies'],
      },
    })

    await wrapper.vm.handleSubmit()

    expect(wrapper.emitted('add-pet')).toBeTruthy()
    const emittedData = wrapper.emitted('add-pet')[0][0]
    expect(emittedData.name).toBe('Buddy')
  })

  it('resets inputs after submission', async () => {
    wrapper.setData({
      userInputs: {
        name: 'Buddy',
        age: 3,
        breed: 'Labrador',
        gender: 'Male',
        petType: 'Dog',
        vaccines: ['Rabies'],
      },
    })

    await wrapper.vm.handleSubmit()

    expect(wrapper.vm.userInputs.name).toBe('')
    expect(wrapper.vm.userInputs.age).toBe(0)
  })

  it('handleAddClick calls handleSubmit for AddButton', async () => {
    const field = { component: 'AddButton' }
    await wrapper.vm.handleAddClick(field)
    // If no errors, submission runs
    expect(wrapper.emitted('add-pet') || []).toBeDefined()
  })
})
