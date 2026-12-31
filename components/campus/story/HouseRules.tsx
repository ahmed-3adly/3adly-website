import { SERVICE_RULES } from "../rules";
import { getService } from "../services";

export function HouseRules() {
  return (
    <ul className="cp-house-rules">
      {SERVICE_RULES.map(({ service, problem, rule }) => {
        const { name, icon: Icon } = getService(service);
        return <li key={service}><h3><Icon size={20} aria-hidden="true" />{name}</h3><p>{problem}</p><p>{rule}</p></li>;
      })}
    </ul>
  );
}
