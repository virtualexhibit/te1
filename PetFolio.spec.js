// tests/PetFolio.spec.js
import { mount } from '@vue/test-utils'
import PetFolio from '../components/PetFolio.vue'
import { PetFolio as PetFolioRecipe } from '../recipes/rPetFolio.js'

describe('PetFolio.vue', () => {
  let wrapper

  beforeEach(() => {
    wrapper = mount(PetFolio)
  })

  it('renders all buttons from PetFolio recipe', () => {
    const buttons = wrapper.findAllComponents({ name: 'AddButton' }) // if all buttons use AddButton
    expect(buttons.length).toBe(PetFolioRecipe.length)
  })

  it('shows registration form when "Register a Pet" button is clicked', async () => {
    const registerButton = PetFolioRecipe.find(
      (field) => field.display.text === 'Register a Pet'
    )

    // call handleClick directly using wrapper.vm
    await wrapper.vm.handleClick(registerButton)

    expect(wrapper.vm.showRegistrationForm).toBe(true)
    expect(wrapper.findComponent({ name: 'RegistrationForm' }).exists()).toBe(true)
  })

  it('hides registration form when "Pet List" button is clicked', async () => {
    const petListButton = PetFolioRecipe.find(
      (field) => field.display.text === 'Pet List'
    )

    // first show form to test hiding
    wrapper.setData({ showRegistrationForm: true })

    await wrapper.vm.handleClick(petListButton)

    expect(wrapper.vm.showRegistrationForm).toBe(false)
    expect(wrapper.findComponent({ name: 'RegistrationForm' }).exists()).toBe(false)
  })
})
