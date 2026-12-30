<h1><img src="https://raw.githubusercontent.com/scouting-commons/.github/main/brand/banners/scouting-api.png" alt="scouting-api"></h1>

**Unofficial TypeScript client for Scouting America APIs, generated from the [scouting-api](https://github.com/scouting-commons/scouting-api) specs.**

> [!NOTE]
> This project is not affiliated with or endorsed by Scouting America.
>
> Calling these APIs is subject to Scouting America's terms of service, whether you call them using this tool or any other way. Use this tool responsibly and at your own risk.
>
> This tool grants no access beyond what Scouting America already gives you. Every endpoint is either public or unlocked by your own Scouting America credentials, which you must supply for any logged-in operations.
>
> This is not a hosted service. Your requests go straight from your machine to Scouting America- there is no telemetry and we (Scouting Commons) cannot see your data or credentials.

## Install

```sh
npm install scouting-api
```

## Usage

`createScoutingClient` returns one SDK per API: `api` for `api.scouting.org`, `auth` for `auth.scouting.org`, `myScouting` for `my.scouting.org`, and `scoutConnect` for `scoutconnect-api.scouting.org`. Each SDK groups its operations by the spec's tags, and each operation returns the parsed response as `data`, or the API's error response as `error`:

```ts
import { createScoutingClient } from "scouting-api";

const scouting = createScoutingClient({ auth: "none" });

const { data, error } = await scouting.api.advancement.listMeritBadges({
	id: "3",
});
if (error) throw new Error(error.message);

console.log(data.meritBadges[0]?.name);
```

Every endpoint, with its client call, is in the [docs](https://scouting-api.scoutingcommons.org/), along with guides to [sign-in](https://scouting-api.scoutingcommons.org/client/sign-in/), [validation](https://scouting-api.scoutingcommons.org/client/validation/), and [configuration](https://scouting-api.scoutingcommons.org/client/configuration/).

## Contributing

The client is generated from the specs, so a wrong field or missing endpoint is fixed in the spec. Issues and pull requests are welcome in the [scouting-api repo](https://github.com/scouting-commons/scouting-api).

## License

[MIT](LICENSE)
