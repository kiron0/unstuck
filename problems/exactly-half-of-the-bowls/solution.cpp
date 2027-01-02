#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> bowls(n);
    for (int& cherries : bowls) cin >> cherries;
    nth_element(bowls.begin(), bowls.begin() + n / 2, bowls.end());
    int smallest = *min_element(bowls.begin(), bowls.end());
    cout << (bowls[n / 2] == smallest ? 2 : 1) << "\n";
}
