export default function Spinner({ size = 'md', center = true }) {
  const spinner = <div className={`spinner spinner-${size}`} />;
  return center ? <div className="spinner-wrap">{spinner}</div> : spinner;
}
