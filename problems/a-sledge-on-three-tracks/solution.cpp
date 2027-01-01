#include <algorithm>
#include <array>
#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    const int never = 1000000000;
    array<int, 4> lifts = {never, 1, 0, 1};
    for (int i = 0; i < n; i++) {
        int rock;
        cin >> rock;
        lifts[rock] = never;
        int best = *min_element(lifts.begin(), lifts.end());
        for (int track = 1; track <= 3; track++) {
            if (track != rock) lifts[track] = min(lifts[track], best + 1);
        }
    }
    cout << *min_element(lifts.begin(), lifts.end()) << "\n";
}
