#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> below(n + 1), branches(n + 1);
    for (int knot = 2; knot <= n; knot++) {
        cin >> below[knot];
        branches[below[knot]]++;
    }

    vector<long long> sizes(n + 1, 1), scores(n + 1, 1);
    vector<int> tips;
    for (int knot = 1; knot <= n; knot++) {
        if (branches[knot] == 0) tips.push_back(knot);
    }
    while (!tips.empty()) {
        int knot = tips.back();
        tips.pop_back();
        scores[knot] *= max(1LL, n - sizes[knot]);
        int lower = below[knot];
        if (lower == 0) continue;
        sizes[lower] += sizes[knot];
        scores[lower] *= sizes[knot];
        if (--branches[lower] == 0) tips.push_back(lower);
    }

    scores[0] = 0;
    long long best = *max_element(scores.begin(), scores.end());
    cout << best << " " << count(scores.begin(), scores.end(), best) << "\n";
}
