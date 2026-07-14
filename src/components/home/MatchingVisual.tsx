import { BrandOrb } from "@/components/brand/BrandOrb";
import { Icon } from "@/components/ui/Icon";

export function MatchingVisual() {
  return (
    <div className="matching-card" aria-label="Human-led recruitment matching journey">
      <div className="matching-card__top">
        <div>
          <span className="matching-kicker">Human-led matching</span>
          <strong>One clear recruitment review</strong>
        </div>
        <BrandOrb size="lg" animated decorative />
      </div>

      <div className="matching-sides">
        <article className="matching-profile matching-profile--candidate">
          <span className="matching-icon"><Icon name="users" /></span>
          <div><small>Candidate profile</small><strong>Goals &amp; experience</strong></div>
        </article>
        <article className="matching-profile matching-profile--employer">
          <span className="matching-icon"><Icon name="building" /></span>
          <div><small>Employer role</small><strong>Need &amp; timescale</strong></div>
        </article>
      </div>

      <div className="matching-signals" aria-label="Matching considerations">
        <span><Icon name="check" size={15} /> Relevant skills</span>
        <span><Icon name="map" size={15} /> Local availability</span>
        <span><Icon name="target" size={15} /> Role priorities</span>
      </div>

      <div className="matching-review">
        <span className="matching-review__mark"><Icon name="document" /></span>
        <div><small>Recruitment team review</small><strong>People, context, availability and role needs considered together</strong></div>
      </div>

      <div className="matching-ready">
        <span><Icon name="check" size={16} /> Ready to shortlist</span>
        <small>Human review complete</small>
      </div>
    </div>
  );
}
