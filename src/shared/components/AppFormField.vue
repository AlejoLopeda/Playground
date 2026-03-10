<script setup>
const props = defineProps({
  label: String,
  modelValue: [String, Number],
  type: {
    type: String,
    default: 'text'
  },
  options: {
    type: Array,
    default: () => []
  },
  placeholder: String,
  required: Boolean
})

const emit = defineEmits(['update:modelValue'])

const handleValue = (event) => {
  emit('update:modelValue', event.target.value)
}
</script>

<template>
  <label class="form-field">
    <span v-if="props.label">{{ props.label }}</span>
    <template v-if="props.type === 'select'">
      <select :value="props.modelValue" @change="handleValue" :required="props.required">
        <option v-if="props.placeholder" value="" disabled>{{ props.placeholder }}</option>
        <option v-for="option in props.options" :key="option.value" :value="option.value">
          {{ option.label }}
        </option>
      </select>
    </template>
    <template v-else-if="props.type === 'textarea'">
      <textarea
        :value="props.modelValue"
        :placeholder="props.placeholder"
        :required="props.required"
        rows="4"
        @input="handleValue"
      />
    </template>
    <template v-else>
      <input
        :type="props.type"
        :value="props.modelValue"
        :placeholder="props.placeholder"
        :required="props.required"
        @input="handleValue"
      />
    </template>
  </label>
</template>

<style scoped>
.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.9rem;
}

input,
select,
textarea {
  border-radius: 10px;
  border: 1px solid var(--color-border);
  padding: 0.65rem 0.9rem;
  font-size: 0.95rem;
  background: #fff;
}
</style>
