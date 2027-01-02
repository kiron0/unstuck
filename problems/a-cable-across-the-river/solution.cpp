#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int l, r;
    cin >> l >> r;
    const long long huge = 1e18;
    vector<long long> best(1 << r, huge), cheapest(r, huge);
    best[0] = 0;
    for (int i = 0; i < l; i++) {
        vector<long long> next(1 << r, huge);
        for (int house = 0; house < r; house++) {
            long long cable;
            cin >> cable;
            cheapest[house] = min(cheapest[house], cable);
            for (int group = 0; group < 1 << r; group++) {
                int joined = group | 1 << house;
                if (best[group] < huge) next[joined] = min(next[joined], best[group] + cable);
            }
        }
        best = next;
    }
    long long answer = huge;
    for (int group = 0; group < 1 << r; group++) {
        long long price = best[group];
        for (int house = 0; house < r; house++) {
            if (!(group >> house & 1)) price += cheapest[house];
        }
        answer = min(answer, price);
    }
    cout << answer << "\n";
}
