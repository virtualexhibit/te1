import { mount } from "@vue/test-utils";
import TextInput from "@/components/TextInput.vue";
import { INPUT_RECIPE } from "@/recipes/rTextBox.js";

describe("TextInput.vue", () => {

  test("merges directives and display with item prop", () => {
    const wrapper = mount(TextInput, {
      props: {
        item: {
          directives: { placeholder: "Custom Placeholder" },
          display: { text: "Custom Label" },
        },
      },
    });

    // merged should combine INPUT_RECIPE + item
    expect(wrapper.vm.merged.directives.placeholder).toBe("Custom Placeholder");
    expect(wrapper.vm.merged.display.text).toBe("Custom Label");
  });

  test("uses INPUT_RECIPE defaults when item prop not given", () => {
    const wrapper = mount(TextInput, {
      props: {}
    });

    expect(wrapper.vm.merged.directives)
      .toMatchObject(INPUT_RECIPE.directives);

    expect(wrapper.vm.merged.display)
      .toMatchObject(INPUT_RECIPE.display);
  });

  test("inputValue getter returns modelValue", () => {
    const wrapper = mount(TextInput, {
      props: {
        modelValue: "Hello"
      },
    });

    expect(wrapper.vm.inputValue).toBe("Hello");
  });

  test("inputValue setter emits update:modelValue", async () => {
    const wrapper = mount(TextInput, {
      props: {
        modelValue: ""
      },
    });

    wrapper.vm.inputValue = "New Value";

    await wrapper.vm.$nextTick();

    expect(wrapper.emitted("update:modelValue")[0][0]).toBe("New Value");
  });

  test("renders label when display.text exists", () => {
    const wrapper = mount(TextInput, {
      props: {
        item: {
          display: { text: "Username" }
        }
      }
    });

    expect(wrapper.find("label").text()).toBe("Username");
  });
});
