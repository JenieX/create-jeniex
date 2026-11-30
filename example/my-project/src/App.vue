<!-- eslint-disable import/extensions -->

<script setup lang="ts">
import { ref } from 'vue';
import IconAccessibility from '~icons/carbon/accessibility';
import IconAlarm from '~icons/carbon/alarm';
import IconUndefinedFilled from '~icons/carbon/undefined-filled';
import IconWheat from '~icons/carbon/wheat';
import IconWarningAlt from '~icons/carbon/warning-alt';
import IconWorshipJewish from '~icons/carbon/worship-jewish';
import IconUndefined from '~icons/carbon/undefined';

defineOptions({
  name: 'VueCounter',
});

console.log('Vue Counter');

const count = ref(7);
</script>

<template>
  <h1>Vue</h1>
  <button @click="count++">Count: {{ count }}</button>

  <br />
  <br />

  <!-- <div> -->
  <IconAccessibility />
  <IconAlarm />
  <IconUndefinedFilled style="font-size: 2em; color: red" />
  <IconWarningAlt />
  <IconWheat style="font-size: 2em; color: red" />
  <IconWorshipJewish />
  <IconUndefined style="color: purple" />
  <!-- </div> -->

  <!-- <br />
  <br />

  <i-carbon-bookmark-add />
  <i-carbon-bookmark />
  <i-carbon-bookmark-filled />
  <i-carbon-bicycle />
  <i-carbon-asleep-filled />
  <i-carbon-cafe />
  <i-carbon-calculation />
  <i-carbon-calculation-alt /> -->

  <!-- https://icon-sets.iconify.design/line-md -->
  <!-- <i-line-md-download-loop style="font-size: 3em; color: orange" /> -->
</template>
