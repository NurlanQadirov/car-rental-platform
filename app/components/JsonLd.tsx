/**
 * JSON-LD strukturlaşdırılmış məlumatı səhifəyə əlavə edir.
 *
 * Yalnız `<script type="application/ld+json">` çap edir — DOM-da yer tutmur,
 * heç bir vizual/layout təsiri yoxdur.
 */

type JsonLdProps = {
  /** `graph(...)` və ya hər hansı schema.org obyekti. */
  data: Record<string, unknown>;
  /** Eyni səhifədə bir neçə skript olduqda ayırd etmək üçün. */
  id?: string;
};

export default function JsonLd({ data, id }: JsonLdProps) {
  // `</script>` ardıcıllığının skriptdən çıxmasının qarşısını alırıq.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      id={id}
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
