import icons from '@/lib/icons.jsx';

// ...props  : spread operator
const Icon = ({ icon, ...props }) => {
  const IconComponent = icons[icon];
  return <IconComponent {...props} />;
};

export default Icon;
