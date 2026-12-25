import { set, unset } from 'sanity'
import { Box, Button, Card, Flex, Grid, Stack, Text } from '@sanity/ui'
import { ICONS } from '../../src/data/icons.js'
import { ICON_KEYS } from '../schemas/iconKeys.js'

// The same gradients as GradientDefinitions in the site's src/components/layout.js.
const GRADIENTS = '<defs><linearGradient id="home-fun-fill" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#43303c"/><stop offset=".55" stop-color="#1b1119"/></linearGradient><linearGradient id="home-work-fill" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#3a4d68"/><stop offset=".55" stop-color="#0d1420"/></linearGradient></defs>'

/** A picture of one of the site's built-in icons. */
export const BuiltInIcon = ({ name, size = '100%' }) => {
  const icon = ICONS[name]
  if (!icon) return null
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 128 128">${GRADIENTS}${icon.svg}</svg>`
  return (
    <img
      src={`data:image/svg+xml,${encodeURIComponent(svg)}`}
      alt=""
      style={{ display: 'block', height: size, objectFit: 'contain', width: size }}
    />
  )
}

/** The picture for a document in a list: its uploaded icon, or its built-in one. */
export const iconMedia = (upload, builtIn) => (
  upload?.asset ? upload : builtIn && <BuiltInIcon name={builtIn} />
)

/** Picks a built-in icon by its picture. Pressing the chosen one again clears it. */
export const IconPicker = ({ value, onChange, readOnly, elementProps }) => (
  <Stack gap={3}>
    <Grid gap={2} style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(96px, 1fr))' }}>
      {ICON_KEYS.map(({ value: key, title }, index) => (
        <Card
          key={key}
          as="button"
          type="button"
          ref={index === 0 ? elementProps.ref : undefined}
          onFocus={elementProps.onFocus}
          onBlur={elementProps.onBlur}
          onClick={() => onChange(value === key ? unset() : set(key))}
          disabled={readOnly}
          aria-pressed={value === key}
          border
          padding={2}
          radius={2}
          tone={value === key ? 'primary' : 'default'}
          style={{ cursor: 'pointer', outline: value === key ? '2px solid currentColor' : undefined }}
        >
          <Stack gap={2}>
            <Flex justify="center"><Box><BuiltInIcon name={key} size={56} /></Box></Flex>
            <Text size={0} align="center">{title}</Text>
          </Stack>
        </Card>
      ))}
    </Grid>
    {value && !readOnly && (
      <Flex><Button mode="ghost" fontSize={1} padding={2} text="Clear, to upload your own" onClick={() => onChange(unset())} /></Flex>
    )}
  </Stack>
)
