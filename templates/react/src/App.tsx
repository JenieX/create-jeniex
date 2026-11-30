import React, { useState } from 'react';
import IconAccessibility from '~icons/carbon/accessibility';
import IconAlarm from '~icons/carbon/alarm';
import IconUndefinedFilled from '~icons/carbon/undefined-filled';
import IconWheat from '~icons/carbon/wheat';
import IconWarningAlt from '~icons/carbon/warning-alt';
import IconWorshipJewish from '~icons/carbon/worship-jewish';
import IconUndefined from '~icons/carbon/undefined';

function ReactCounter(): React.JSX.Element {
  console.log('React Counter');

  const [count, setCount] = useState(0);

  return (
    <>
      <h1>React</h1>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      <br></br>
      <br></br>
      <IconAccessibility />
      <IconAlarm />
      <IconUndefinedFilled style={{ fontSize: '2em', color: 'red' }} />
      <IconWarningAlt />
      <IconWheat style={{ fontSize: '2em', color: 'red' }} />
      <IconWorshipJewish />
      <IconUndefined style={{ color: 'purple' }} />
    </>
  );
}

// Do this if yuo plan on disabling `terserOptions.keep_fnames`
ReactCounter.displayName = 'ReactCounter';

const icons = {
  IconAccessibility,
  IconAlarm,
  IconUndefinedFilled,
  IconWheat,
  IconWarningAlt,
  IconWorshipJewish,
  IconUndefined,
};

for (const [name, Component] of Object.entries(icons)) {
  /**
   * `terserOptions.keep_fnames` set to `true` doesn't keep external component
   * names, so we do this
   */
  Component.displayName = name;
}

export { ReactCounter };
