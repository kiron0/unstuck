#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    map<long long, pair<int, int>> seen;
    seen[0] = {0, 1};
    long long rest = 0, groups = 0;
    int longest = 0;
    for (int day = 1; day <= n; day++) {
        long long eggs;
        cin >> eggs;
        rest = (rest + eggs) % k;
        auto [place, fresh] = seen.try_emplace(rest, day, 1);
        if (fresh) continue;
        groups += place->second.second++;
        longest = max(longest, day - place->second.first);
    }
    cout << groups << ' ' << longest << '\n';
}
