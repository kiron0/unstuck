#include <algorithm>
#include <cstdlib>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

const int NOWHERE = 26;

int distance_between(int a, int b) {
    if (a == NOWHERE) return 0;
    return abs(a / 6 - b / 6) + abs(a % 6 - b % 6);
}

int main() {
    string word;
    cin >> word;
    const int far = 1000000000;
    vector<int> costs(NOWHERE + 1, far);
    costs[NOWHERE] = 0;

    for (size_t i = 1; i < word.size(); i++) {
        int last = word[i - 1] - 'a', next = word[i] - 'a';
        int step = distance_between(last, next);
        vector<int> moved(NOWHERE + 1);
        for (int other = 0; other <= NOWHERE; other++) moved[other] = min(far, costs[other] + step);
        for (int other = 0; other <= NOWHERE; other++) {
            moved[last] = min(moved[last], costs[other] + distance_between(other, next));
        }
        costs = moved;
    }
    cout << *min_element(costs.begin(), costs.end()) << "\n";
}
