<script lang="ts">
  import IconAccessibility from '~icons/carbon/accessibility';
  import IconAlarm from '~icons/carbon/alarm';
  import IconUndefinedFilled from '~icons/carbon/undefined-filled';
  import IconWheat from '~icons/carbon/wheat';
  import IconWarningAlt from '~icons/carbon/warning-alt';
  import IconWorshipJewish from '~icons/carbon/worship-jewish';
  import IconUndefined from 'virtual:icons/carbon/undefined';

  console.log('Svelte Counter');

  let count = $state(0);
</script>

<h1>Svelte</h1>
<button onclick={() => count++}>Count: {count}</button>
<br />
<br />
<IconAccessibility />
<IconAlarm />
<IconUndefinedFilled style="font-size: 2em; color: red" />
<IconWarningAlt />
<IconWheat style="font-size: 2em; color: red" />
<IconWorshipJewish />
<IconUndefined style="color: purple" />
