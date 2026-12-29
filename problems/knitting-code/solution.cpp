#include <bits/stdc++.h>
using namespace std;

int main() {
    string code;
    cin >> code;

    vector<array<long long, 26>> counts(1);
    vector<int> repeats;
    counts[0].fill(0);
    int times = 0;
    for (char sign : code) {
        if (isalpha(sign)) {
            counts.back()[sign - 'a']++;
        } else if (isdigit(sign)) {
            times = 10 * times + (sign - '0');
        } else if (sign == '(') {
            repeats.push_back(times);
            counts.push_back({});
            times = 0;
        } else {
            auto group = counts.back();
            counts.pop_back();
            for (int i = 0; i < 26; i++) counts.back()[i] += group[i] * repeats.back();
            repeats.pop_back();
        }
    }

    auto best = max_element(counts[0].begin(), counts[0].end());
    cout << char('a' + (best - counts[0].begin())) << ' ' << *best << '\n';
}
