#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    set<array<int, 3>> booth;
    unordered_map<int, pair<int, int>> known;
    for (int wish = 0; wish < n; wish++) {
        int record;
        cin >> record;
        int leaving = 0, count = 1;
        auto found = known.find(record);
        if (found != known.end()) {
            count = found->second.first + 1;
            booth.erase({found->second.first, found->second.second, record});
        } else if ((int)booth.size() == k) {
            leaving = (*booth.begin())[2];
            booth.erase(booth.begin());
            known.erase(leaving);
        }
        known[record] = {count, wish};
        booth.insert({count, wish, record});
        cout << leaving << (wish < n - 1 ? ' ' : '\n');
    }
}
