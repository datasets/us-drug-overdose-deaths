# Fact for checking

This check was made on CDC's 10 November 2026 release. README.md has since been updated to newer data; see its text for the current release.

Claim (README "What stands out"): US drug overdose deaths have fallen by 42% from their peak. 64,433 reported deaths in the 12 months to June 2026 (latest month in the 10 Nov 2026 CDC release), against a reported peak of 111,466 in the 12 months to June 2023; lowest since the 12 months to December 2016 (63,938). Predicted (adjusted for delayed reporting): 65,724 latest vs predicted peak 112,418 (12 months to August 2023), -41.5%.

Numbers (US, indicator all_drugs, from data/overdose-deaths.csv):

- Reported peak: 111,466, date 2023-06-30
- Reported latest: 64,433, date 2026-06-30 (incomplete=true, provisional)
- Change: 64433/111466 - 1 = -42.2%
- Last time reported was at or below 64,433 before 2026-06-30: 2016-12-31 (63,938)
- Predicted peak: 112,418, date 2023-08-31; predicted latest 65,724; change -41.5%

Recompute:

```sh
node -e 'const L=require("fs").readFileSync("data/overdose-deaths.csv","utf8").trim().split("\n").slice(1).map(l=>l.split(",")).filter(r=>r[1]=="US"&&r[3]=="all_drugs");for(const i of [4,5]){const p=L.reduce((a,b)=>+b[i]>+a[i]?b:a),l=L.at(-1),prev=L.filter(r=>r[0]<l[0]&&+r[i]<=+l[i]).at(-1);console.log(i==4?"reported":"predicted","peak",p[0],p[i],"latest",l[0],l[i],"change%",((l[i]/p[i]-1)*100).toFixed(1),"last as low",prev[0],prev[i])}'
```

Note for the checker: our ideas list said "65,351 in the 12 months to May 2026"; the current release has June 2026 as the newest month, and gives May 2026 as 65,720 reported / 66,601 predicted, so the earlier figure came from an older release (CDC revises recent months upward each month).
