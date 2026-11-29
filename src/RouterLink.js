import React from 'react'
import { Link } from 'react-router-dom'

// react-router v4's Link is a class component and doesn't forward refs, but MUI
// components rendered with `component={...}` need a ref to the DOM node.
const RouterLink = React.forwardRef((props, ref) => <Link innerRef={ref} {...props} />)

export default RouterLink
