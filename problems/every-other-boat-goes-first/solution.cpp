#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, first;
    cin >> n >> first;
    vector<int> next_boat(n + 1);
    for (int i = 1; i <= n; i++) cin >> next_boat[i];

    int odd = first, even = next_boat[first];
    int first_even = even;
    while (even != 0 && next_boat[even] != 0) {
        next_boat[odd] = next_boat[even];
        odd = next_boat[odd];
        next_boat[even] = next_boat[odd];
        even = next_boat[even];
    }
    next_boat[odd] = first_even;

    cout << first << "\n";
    for (int i = 1; i <= n; i++) cout << (i > 1 ? " " : "") << next_boat[i];
    cout << "\n";
}
