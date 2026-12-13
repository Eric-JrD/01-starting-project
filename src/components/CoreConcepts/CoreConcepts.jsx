import { CORE_CONCEPTS } from "../../assets/data";
import CoreConcept from "./CoreConcept";
import Section from "../Sections.jsx";

export default function CoreConcepts(){
    return(
        // <section id="core-concepts">
        //     <h2>Time to get started!</h2>
        //     <ul>
        //         {CORE_CONCEPTS.map((conceptItem)=><CoreConcept {...conceptItem}/>)};
        //     </ul>
        // </section>
        <Section title="Time to get started" id="core-concepts">
            <ul>
                {CORE_CONCEPTS.map((conceptItem)=>
                <CoreConcept key={conceptItem.title} {...conceptItem}/>
                )}
            </ul>
        </Section>
    );
}